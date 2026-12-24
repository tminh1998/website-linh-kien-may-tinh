package vn.edu.thanhdo.linhkien.entity;

import java.util.Set;

public enum OrderStatus {
    PENDING, CONFIRMED, SHIPPING, COMPLETED, CANCELLED;

    /** Đơn chỉ đi tới, không quay ngược lại. Đã giao cho shipper thì không huỷ được nữa. */
    public boolean canChangeTo(OrderStatus next) {
        return switch (this) {
            case PENDING -> Set.of(CONFIRMED, CANCELLED).contains(next);
            case CONFIRMED -> Set.of(SHIPPING, CANCELLED).contains(next);
            case SHIPPING -> next == COMPLETED;
            case COMPLETED, CANCELLED -> false;
        };
    }
}
