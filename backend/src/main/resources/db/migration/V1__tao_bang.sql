CREATE TABLE users (
    id            BIGSERIAL PRIMARY KEY,
    full_name     VARCHAR(100) NOT NULL,
    email         VARCHAR(120) NOT NULL UNIQUE,
    password_hash VARCHAR(100) NOT NULL,
    phone         VARCHAR(15),
    address       VARCHAR(255),
    role          VARCHAR(20)  NOT NULL DEFAULT 'CUSTOMER' CHECK (role IN ('CUSTOMER', 'ADMIN')),
    active        BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMP    NOT NULL DEFAULT now()
);

CREATE TABLE categories (
    id         BIGSERIAL PRIMARY KEY,
    name       VARCHAR(100) NOT NULL UNIQUE,
    slug       VARCHAR(120) NOT NULL UNIQUE,
    sort_order INT          NOT NULL DEFAULT 0
);

CREATE TABLE products (
    id              BIGSERIAL PRIMARY KEY,
    category_id     BIGINT       NOT NULL REFERENCES categories (id),
    name            VARCHAR(200) NOT NULL,
    slug            VARCHAR(220) NOT NULL UNIQUE,
    brand           VARCHAR(60)  NOT NULL,
    price           BIGINT       NOT NULL CHECK (price > 0),
    old_price       BIGINT       CHECK (old_price IS NULL OR old_price > price),
    stock           INT          NOT NULL DEFAULT 0 CHECK (stock >= 0),
    warranty_months INT          NOT NULL DEFAULT 12,
    image_url       VARCHAR(255),
    description     TEXT,
    -- mỗi loại linh kiện có thông số khác nhau nên để JSON thay vì tạo hàng chục cột.
    -- Không dùng JSONB vì JSONB tự đảo thứ tự các khoá, bảng thông số hiện ra sẽ lộn xộn.
    specs           JSON         NOT NULL DEFAULT '{}',
    active          BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMP    NOT NULL DEFAULT now()
);
CREATE INDEX idx_products_category ON products (category_id);
CREATE INDEX idx_products_brand ON products (brand);
CREATE INDEX idx_products_price ON products (price);

CREATE TABLE orders (
    id               BIGSERIAL PRIMARY KEY,
    code             VARCHAR(20)  NOT NULL UNIQUE,
    user_id          BIGINT       NOT NULL REFERENCES users (id),
    receiver_name    VARCHAR(100) NOT NULL,
    receiver_phone   VARCHAR(15)  NOT NULL,
    shipping_address VARCHAR(255) NOT NULL,
    note             VARCHAR(500),
    payment_method   VARCHAR(20)  NOT NULL CHECK (payment_method IN ('COD', 'BANK_TRANSFER')),
    status           VARCHAR(20)  NOT NULL DEFAULT 'PENDING'
        CHECK (status IN ('PENDING', 'CONFIRMED', 'SHIPPING', 'COMPLETED', 'CANCELLED')),
    subtotal         BIGINT       NOT NULL,
    shipping_fee     BIGINT       NOT NULL,
    total            BIGINT       NOT NULL,
    created_at       TIMESTAMP    NOT NULL DEFAULT now(),
    updated_at       TIMESTAMP    NOT NULL DEFAULT now()
);
CREATE INDEX idx_orders_user ON orders (user_id);
CREATE INDEX idx_orders_status ON orders (status);

CREATE TABLE order_items (
    id           BIGSERIAL PRIMARY KEY,
    order_id     BIGINT       NOT NULL REFERENCES orders (id) ON DELETE CASCADE,
    product_id   BIGINT       NOT NULL REFERENCES products (id),
    product_name VARCHAR(200) NOT NULL,
    unit_price   BIGINT       NOT NULL,
    quantity     INT          NOT NULL CHECK (quantity > 0)
);
CREATE INDEX idx_order_items_order ON order_items (order_id);
