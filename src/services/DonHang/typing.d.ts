export enum TrangThaiDonHang {
  CHO_XAC_NHAN = 'Chờ xác nhận',
  DANG_GIAO = 'Đang giao',
  HOAN_THANH = 'Hoàn thành',
  HUY = 'Hủy',
}

export interface KhachHang {
  _id: string;
  ma: string;
  ten: string;
  sdt: string;
  diaChi: string;
}

export interface SanPham {
  _id: string;
  ma: string;
  ten: string;
  gia: number;
  donVi: string;
}

export interface ChiTietDonHang {
  sanPhamId: string;
  soLuong: number;
  gia: number;
  thanhTien: number;
}

export interface IRecord {
  _id: string;
  maDonHang: string;
  khachHangId: string;
  khachHangInfo?: KhachHang;
  ngayDatHang: string;
  chiTiet: ChiTietDonHang[];
  tongTien: number;
  trangThai: TrangThaiDonHang;
  ghiChu?: string;
  createdAt?: string;
  updatedAt?: string;
}
