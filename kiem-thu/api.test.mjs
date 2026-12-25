// Kiểm thử API: chạy khi backend đang mở. node kiem-thu/api.test.mjs
import assert from 'node:assert/strict'
import { before, test } from 'node:test'

const BASE = process.env.API ?? 'http://localhost:8080/api'
const cookie = {}

async function call(method, path, { as, body } = {}) {
  const res = await fetch(BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(cookie[as] && { Cookie: cookie[as] }) },
    body: body && JSON.stringify(body),
  })
  const text = await res.text()
  return { status: res.status, data: text ? JSON.parse(text) : null, setCookie: res.headers.get('set-cookie') }
}
const keep = (as, res) => { cookie[as] = res.setCookie.split(';')[0]; return res }
const person = (tag) => ({ fullName: 'Người thử ' + tag, email: `${tag}${Date.now()}@thu.example`, phone: '0911111111', password: 'matkhau1' })
const product = async (q) => (await call('GET', '/products?q=' + encodeURIComponent(q))).data.items[0]
const order = (as, p, quantity = 1) => call('POST', '/orders', { as, body: {
  receiverName: 'Người thử', receiverPhone: '0911111111', shippingAddress: 'Hà Nội', paymentMethod: 'COD', items: [{ productId: p.id, quantity }] } })

before(async () => {
  for (const tag of ['a', 'b']) keep(tag, await call('POST', '/auth/register', { body: person(tag) }))
  keep('admin', await call('POST', '/auth/login', { body: { email: 'admin@corestation.example', password: '123456' } }))
})

test('Cookie đăng nhập có cờ HttpOnly và SameSite', async () => {
  const res = await call('POST', '/auth/login', { body: { email: 'admin@corestation.example', password: '123456' } })
  assert.match(res.setCookie, /HttpOnly/)
  assert.match(res.setCookie, /SameSite=Lax/)
})
test('Đăng ký sai định dạng trả lỗi theo từng ô', async () => {
  const res = await call('POST', '/auth/register', { body: { fullName: '', email: 'sai', phone: '12', password: '1' } })
  assert.equal(res.status, 400)
  assert.deepEqual(Object.keys(res.data.fields).sort(), ['email', 'fullName', 'password', 'phone'])
})
test('Email đã dùng thì không đăng ký lại được', async () => {
  assert.equal((await call('POST', '/auth/register', { body: { ...person('c'), email: 'admin@corestation.example' } })).status, 409)
})
test('Sai mật khẩu bị từ chối', async () => {
  assert.equal((await call('POST', '/auth/login', { body: { email: 'admin@corestation.example', password: 'saimatkhau' } })).status, 401)
})
test('Lọc nhiều hãng cùng khoảng giá', async () => {
  const { data } = await call('GET', '/products?brand=ASUS&brand=MSI&maxPrice=6000000&sort=price_asc&size=50')
  assert.ok(data.items.length >= 3)
  assert.ok(data.items.every((p) => ['ASUS', 'MSI'].includes(p.brand) && p.price <= 6000000))
})
test('Tìm kiếm không phân biệt thứ tự từ', async () => {
  assert.equal((await product('evo samsung')).brand, 'Samsung')
})
test('Chưa đăng nhập không đặt được hàng', async () => {
  assert.equal((await order(null, await product('G502'))).status, 401)
})
test('Khách không gọi được API quản trị', async () => {
  assert.equal((await call('GET', '/admin/dashboard', { as: 'a' })).status, 403)
})
test('Giá gửi kèm từ trình duyệt không có tác dụng', async () => {
  const p = await product('G502')
  const res = await call('POST', '/orders', { as: 'a', body: { receiverName: 'A', receiverPhone: '0911111111', shippingAddress: 'HN', paymentMethod: 'COD', items: [{ productId: p.id, quantity: 1, price: 1 }] } })
  assert.equal(res.status, 201)
  assert.equal(res.data.total, p.price + 30000)
  await call('POST', `/orders/${res.data.code}/cancel`, { as: 'a' })
})
test('Đặt hàng trừ kho, huỷ đơn trả lại kho', async () => {
  const p = await product('TRX50')
  const res = await order('a', p, 2)
  assert.equal((await product('TRX50')).stock, p.stock - 2)
  assert.equal((await call('GET', `/orders/${res.data.code}`, { as: 'b' })).status, 404)
  assert.equal((await call('POST', `/orders/${res.data.code}/cancel`, { as: 'a' })).data.status, 'CANCELLED')
  assert.equal((await product('TRX50')).stock, p.stock)
})
test('Hai người mua chiếc cuối cùng, chỉ một đơn thành công', async () => {
  const p = await product('4090')
  assert.equal(p.stock, 1)
  const results = await Promise.all([order('a', p), order('b', p)])
  assert.deepEqual(results.map((r) => r.status).sort(), [201, 409])
  const win = results[0].status === 201 ? 0 : 1
  await call('POST', `/orders/${results[win].data.code}/cancel`, { as: ['a', 'b'][win] })
})
test('Quản trị chuyển trạng thái đơn đúng thứ tự', async () => {
  const { data } = await order('a', await product('Ducky'))
  const move = (status) => call('PUT', `/admin/orders/${data.code}/status`, { as: 'admin', body: { status } })
  assert.equal((await move('COMPLETED')).status, 409)
  for (const s of ['CONFIRMED', 'SHIPPING', 'COMPLETED']) assert.equal((await move(s)).data.status, s)
  assert.equal((await call('POST', `/orders/${data.code}/cancel`, { as: 'a' })).status, 409)
})
test('Khoá khách hàng thì phiên đang mở mất quyền', async () => {
  const me = person('khoa')
  const { data } = keep('locked', await call('POST', '/auth/register', { body: me }))
  await call('PUT', `/admin/customers/${data.id}/active?value=false`, { as: 'admin' })
  assert.equal((await call('GET', '/auth/me', { as: 'locked' })).status, 401)
  assert.equal((await call('POST', '/auth/login', { body: { email: me.email, password: me.password } })).status, 403)
})
test('Không xoá được danh mục còn sản phẩm', async () => {
  assert.equal((await call('DELETE', '/admin/categories/1', { as: 'admin' })).status, 409)
})
test('Các trang quản trị đều trả dữ liệu', async () => {
  for (const path of ['/dashboard', '/products', '/orders?status=PENDING', '/orders?q=LKMAU', '/customers?q=khach'])
    assert.equal((await call('GET', '/admin' + path, { as: 'admin' })).status, 200, path)
})
test('Thông số giữ đúng thứ tự sau khi bán hàng và sau khi sửa', async () => {
  const p = await product('G502')
  const names = Object.keys(p.specs)
  assert.deepEqual(names, ['Cảm biến', 'DPI tối đa', 'Số nút', 'Kết nối'])
  const placed = await order('a', p)
  assert.deepEqual(Object.keys((await product('G502')).specs), names)
  await call('POST', `/orders/${placed.data.code}/cancel`, { as: 'a' })

  const saved = await call('PUT', `/admin/products/${p.id}`, { as: 'admin', body: p })
  assert.equal(saved.status, 200)
  assert.deepEqual(Object.keys((await product('G502')).specs), names)
})
