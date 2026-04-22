import { message } from 'antd';
import { useState } from 'react';
import { TrangThaiDonHang, type KhachHang, type SanPham, type IRecord } from '@/services/DonHang/typing.d';

const STORAGE_KEY = 'donhang_data';
const CUSTOMERS_KEY = 'donhang_customers';
const PRODUCTS_KEY = 'donhang_products';

// Sample data initialization
const initSampleData = () => {
  // Initialize customers if not exists
  if (!localStorage.getItem(CUSTOMERS_KEY)) {
    const customers: KhachHang[] = [
      { _id: '1', ma: 'KH001', ten: 'Nguyễn Văn Hùng', sdt: '0901234567', diaChi: 'Hà Nội' },
      { _id: '2', ma: 'KH002', ten: 'Trần Thị Mai', sdt: '0912345678', diaChi: 'TP Hồ Chí Minh' },
      { _id: '3', ma: 'KH003', ten: 'Lê Quốc Bảo', sdt: '0923456789', diaChi: 'Đà Nẵng' },
      { _id: '4', ma: 'KH004', ten: 'Phạm Thị Lan', sdt: '0934567890', diaChi: 'Hải Phòng' },
      { _id: '5', ma: 'KH005', ten: 'Hoàng Minh Tuấn', sdt: '0945678901', diaChi: 'Cần Thơ' },
    ];
    localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(customers));
  }

  // Initialize products if not exists
  if (!localStorage.getItem(PRODUCTS_KEY)) {
    const products: SanPham[] = [
      { _id: '1', ma: 'SP001', ten: 'Laptop Dell XPS 15', gia: 25000000, donVi: 'cái' },
      { _id: '2', ma: 'SP002', ten: 'iPhone 14 Pro Max', gia: 30000000, donVi: 'cái' },
      { _id: '3', ma: 'SP003', ten: 'Samsung Galaxy S23', gia: 20000000, donVi: 'cái' },
      { _id: '4', ma: 'SP004', ten: 'MacBook Air M2', gia: 28000000, donVi: 'cái' },
      { _id: '5', ma: 'SP005', ten: 'iPad Pro 12.9', gia: 22000000, donVi: 'cái' },
      { _id: '6', ma: 'SP006', ten: 'AirPods Pro 2', gia: 5000000, donVi: 'cái' },
      { _id: '7', ma: 'SP007', ten: 'Samsung Watch 5', gia: 7000000, donVi: 'cái' },
      { _id: '8', ma: 'SP008', ten: 'Logitech MX Master 3', gia: 2000000, donVi: 'cái' },
    ];
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  }

  // Initialize orders if not exists
  if (!localStorage.getItem(STORAGE_KEY)) {
    const orders: IRecord[] = [
      {
        _id: '1',
        maDonHang: 'DH001',
        khachHangId: '1',
        khachHangInfo: { _id: '1', ma: 'KH001', ten: 'Nguyễn Văn A', sdt: '0901234567', diaChi: 'Hà Nội' },
        ngayDatHang: '2024-01-15',
        chiTiet: [
          { sanPhamId: '1', soLuong: 1, gia: 25000000, thanhTien: 25000000 },
          { sanPhamId: '6', soLuong: 2, gia: 5000000, thanhTien: 10000000 },
        ],
        tongTien: 35000000,
        trangThai: TrangThaiDonHang.HOAN_THANH,
        ghiChu: 'Khách hàng đã thanh toán',
        createdAt: '2024-01-15T10:00:00',
        updatedAt: '2024-01-15T10:00:00',
      },
      {
        _id: '2',
        maDonHang: 'DH002',
        khachHangId: '2',
        khachHangInfo: { _id: '2', ma: 'KH002', ten: 'Trần Thị B', sdt: '0912345678', diaChi: 'TP Hồ Chí Minh' },
        ngayDatHang: '2024-01-20',
        chiTiet: [
          { sanPhamId: '2', soLuong: 1, gia: 30000000, thanhTien: 30000000 },
        ],
        tongTien: 30000000,
        trangThai: TrangThaiDonHang.DANG_GIAO,
        ghiChu: 'Đang vận chuyển',
        createdAt: '2024-01-20T14:30:00',
        updatedAt: '2024-01-20T14:30:00',
      },
      {
        _id: '3',
        maDonHang: 'DH003',
        khachHangId: '3',
        khachHangInfo: { _id: '3', ma: 'KH003', ten: 'Lê Văn C', sdt: '0923456789', diaChi: 'Đà Nẵng' },
        ngayDatHang: '2024-01-25',
        chiTiet: [
          { sanPhamId: '3', soLuong: 2, gia: 20000000, thanhTien: 40000000 },
          { sanPhamId: '7', soLuong: 1, gia: 7000000, thanhTien: 7000000 },
        ],
        tongTien: 47000000,
        trangThai: TrangThaiDonHang.CHO_XAC_NHAN,
        ghiChu: 'Chờ xác nhận từ khách hàng',
        createdAt: '2024-01-25T09:15:00',
        updatedAt: '2024-01-25T09:15:00',
      },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  }
};

// Initialize sample data on first load
initSampleData();

// Function to reset sample data (for development)
export const resetSampleData = () => {
  localStorage.removeItem(CUSTOMERS_KEY);
  localStorage.removeItem(PRODUCTS_KEY);
  localStorage.removeItem(STORAGE_KEY);
  initSampleData();
};

export default () => {
  const [danhSach, setDanhSach] = useState<IRecord[]>([]);
  const [record, setRecord] = useState<IRecord>();
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [loading, setLoading] = useState<boolean>(false);
  const [formSubmiting, setFormSubmiting] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [isView, setIsView] = useState<boolean>(true);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [total, setTotal] = useState<number>(0);

  // Get all orders from localStorage
  const getOrders = (): IRecord[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  };

  // Save orders to localStorage
  const saveOrders = (orders: IRecord[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  };

  // Get customers from localStorage
  const getCustomers = (): KhachHang[] => {
    const data = localStorage.getItem(CUSTOMERS_KEY);
    return data ? JSON.parse(data) : [];
  };

  // Get products from localStorage
  const getProducts = (): SanPham[] => {
    const data = localStorage.getItem(PRODUCTS_KEY);
    return data ? JSON.parse(data) : [];
  };

  // Get model (paginated)
  const getModel = async () => {
    setLoading(true);
    try {
      const orders = getOrders();
      setTotal(orders.length);
      
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedOrders = orders.slice(startIndex, endIndex);
      
      setDanhSach(paginatedOrders);
      return paginatedOrders;
    } catch (error) {
      message.error('Lỗi khi tải dữ liệu');
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Get all orders
  const getAllModel = async () => {
    setLoading(true);
    try {
      const orders = getOrders();
      setDanhSach(orders);
      return orders;
    } catch (error) {
      message.error('Lỗi khi tải dữ liệu');
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Get by ID
  const getByIdModel = async (id: string) => {
    setLoading(true);
    try {
      const orders = getOrders();
      const order = orders.find((o) => o._id === id);
      if (order) {
        setRecord(order);
        return order;
      }
      return null;
    } catch (error) {
      message.error('Lỗi khi tải dữ liệu');
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Check if order code exists
  const checkOrderCodeExists = (maDonHang: string, excludeId?: string): boolean => {
    const orders = getOrders();
    return orders.some((o) => o.maDonHang === maDonHang && o._id !== excludeId);
  };

  // Post (Create)
  const postModel = async (values: IRecord) => {
    if (formSubmiting) return Promise.reject('Form is submitting');
    setFormSubmiting(true);
    
    try {
      // Validate
      if (!values.maDonHang || !values.khachHangId || !values.ngayDatHang || !values.chiTiet || values.chiTiet.length === 0) {
        message.error('Vui lòng điền đầy đủ thông tin');
        return Promise.reject('Missing required fields');
      }

      // Check duplicate order code
      if (checkOrderCodeExists(values.maDonHang)) {
        message.error('Mã đơn hàng đã tồn tại');
        return Promise.reject('Duplicate order code');
      }

      const orders = getOrders();
      const customers = getCustomers();
      const customerInfo = customers.find((c) => c._id === values.khachHangId);
      
      const newOrder: IRecord = {
        ...values,
        _id: Date.now().toString(),
        khachHangInfo: customerInfo,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      orders.unshift(newOrder);
      saveOrders(orders);
      
      message.success('Thêm mới đơn hàng thành công');
      setVisibleForm(false);
      await getModel();
      
      return newOrder;
    } catch (error) {
      message.error('Lỗi khi thêm đơn hàng');
      return Promise.reject(error);
    } finally {
      setFormSubmiting(false);
    }
  };

  // Put (Update)
  const putModel = async (id: string, values: IRecord) => {
    if (formSubmiting) return Promise.reject('Form is submitting');
    setFormSubmiting(true);
    
    try {
      // Validate
      if (!values.maDonHang || !values.khachHangId || !values.ngayDatHang || !values.chiTiet || values.chiTiet.length === 0) {
        message.error('Vui lòng điền đầy đủ thông tin');
        return Promise.reject('Missing required fields');
      }

      // Check duplicate order code (excluding current record)
      if (checkOrderCodeExists(values.maDonHang, id)) {
        message.error('Mã đơn hàng đã tồn tại');
        return Promise.reject('Duplicate order code');
      }

      const orders = getOrders();
      const index = orders.findIndex((o) => o._id === id);
      
      if (index === -1) {
        message.error('Không tìm thấy đơn hàng');
        return Promise.reject('Order not found');
      }

      const customers = getCustomers();
      const customerInfo = customers.find((c) => c._id === values.khachHangId);

      orders[index] = {
        ...values,
        _id: id,
        khachHangInfo: customerInfo,
        updatedAt: new Date().toISOString(),
      };
      
      saveOrders(orders);
      
      message.success('Cập nhật đơn hàng thành công');
      setVisibleForm(false);
      await getModel();
      
      return orders[index];
    } catch (error) {
      message.error('Lỗi khi cập nhật đơn hàng');
      return Promise.reject(error);
    } finally {
      setFormSubmiting(false);
    }
  };

  // Delete
  const deleteModel = async (id: string) => {
    setLoading(true);
    try {
      const orders = getOrders();
      const index = orders.findIndex((o) => o._id === id);
      
      if (index === -1) {
        message.error('Không tìm thấy đơn hàng');
        return Promise.reject('Order not found');
      }

      // Check if order can be cancelled (only "Chờ xác nhận" status)
      if (orders[index].trangThai !== TrangThaiDonHang.CHO_XAC_NHAN) {
        message.error('Chỉ có thể hủy đơn hàng ở trạng thái "Chờ xác nhận"');
        return Promise.reject('Cannot cancel order');
      }

      orders[index].trangThai = TrangThaiDonHang.HUY;
      orders[index].updatedAt = new Date().toISOString();
      
      saveOrders(orders);
      
      message.success('Hủy đơn hàng thành công');
      await getModel();
      
      return orders[index];
    } catch (error) {
      message.error('Lỗi khi hủy đơn hàng');
      return Promise.reject(error);
    } finally {
      setLoading(false);
    }
  };

  // Handle edit
  const handleEdit = (rec?: IRecord) => {
    if (rec) setRecord(rec);
    setEdit(true);
    setIsView(false);
    setVisibleForm(true);
  };

  // Handle view
  const handleView = (rec?: IRecord) => {
    if (rec) setRecord(rec);
    setEdit(false);
    setIsView(true);
    setVisibleForm(true);
  };

  return {
    danhSach,
    setDanhSach,
    record,
    setRecord,
    page,
    setPage,
    limit,
    setLimit,
    loading,
    setLoading,
    formSubmiting,
    setFormSubmiting,
    edit,
    setEdit,
    isView,
    setIsView,
    visibleForm,
    setVisibleForm,
    total,
    setTotal,
    getModel,
    getAllModel,
    getByIdModel,
    postModel,
    putModel,
    deleteModel,
    handleEdit,
    handleView,
    getCustomers,
    getProducts,
    checkOrderCodeExists,
  };
};
