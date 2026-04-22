import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Col, DatePicker, Descriptions, Form, Input, InputNumber, Row, Select, Table } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import { TrangThaiDonHang, type KhachHang, type SanPham, type IRecord, type ChiTietDonHang } from '@/services/DonHang/typing.d';
import moment from 'moment';

const FormDonHang = (props: any) => {
  const [form] = Form.useForm();
  const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm, getCustomers, getProducts } =
    useModel('donhang' as any);
  const title = props?.title ?? '';

  const [customers, setCustomers] = useState<KhachHang[]>([]);
  const [products, setProducts] = useState<SanPham[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<ChiTietDonHang[]>([]);

  useEffect(() => {
    // Load customers and products
    setCustomers(getCustomers());
    setProducts(getProducts());
  }, []);

  useEffect(() => {
    if (!visibleForm) {
      resetFieldsForm(form);
      setSelectedProducts([]);
    } else if (record?._id) {
      form.setFieldsValue({
        ...record,
        ngayDatHang: moment(record.ngayDatHang),
      });
      setSelectedProducts(record.chiTiet || []);
    }
  }, [record?._id, visibleForm]);

  const onFinish = async (values: any) => {
    // Calculate total
    const tongTien = selectedProducts.reduce((sum, item) => sum + item.thanhTien, 0);

    const orderData: IRecord = {
      ...values,
      ngayDatHang: values.ngayDatHang.format('YYYY-MM-DD'),
      chiTiet: selectedProducts,
      tongTien,
      trangThai: values.trangThai || TrangThaiDonHang.CHO_XAC_NHAN,
    };

    if (edit) {
      await putModel(record?._id ?? '', orderData)
        .then()
        .catch((er: any) => console.log(er));
    } else {
      await postModel(orderData)
        .then(() => form.resetFields())
        .catch((er: any) => console.log(er));
    }
  };

  const handleAddProduct = () => {
    setSelectedProducts([...selectedProducts, { sanPhamId: '', soLuong: 1, gia: 0, thanhTien: 0 }]);
  };

  const handleRemoveProduct = (index: number) => {
    const newProducts = selectedProducts.filter((_, i) => i !== index);
    setSelectedProducts(newProducts);
  };

  const handleProductChange = (index: number, field: string, value: any) => {
    const newProducts = [...selectedProducts];
    newProducts[index] = { ...newProducts[index], [field]: value };

    // If product changed, update price
    if (field === 'sanPhamId') {
      const product = products.find((p) => p._id === value);
      if (product) {
        newProducts[index].gia = product.gia;
        newProducts[index].thanhTien = product.gia * newProducts[index].soLuong;
      }
    }

    // If quantity changed, update total
    if (field === 'soLuong') {
      newProducts[index].thanhTien = newProducts[index].gia * value;
    }

    setSelectedProducts(newProducts);
  };

  const productColumns = [
    {
      title: 'Sản phẩm',
      dataIndex: 'sanPhamId',
      width: 250,
      render: (value: string, record: ChiTietDonHang, index: number) => (
        <Select
          value={value}
          onChange={(val) => handleProductChange(index, 'sanPhamId', val)}
          style={{ width: '100%' }}
          disabled={isView}
          placeholder="Chọn sản phẩm"
        >
          {products.map((p) => (
            <Select.Option key={p._id} value={p._id}>
              {p.ma} - {p.ten} ({new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p.gia)})
            </Select.Option>
          ))}
        </Select>
      ),
    },
    {
      title: 'Số lượng',
      dataIndex: 'soLuong',
      width: 100,
      render: (value: number, record: ChiTietDonHang, index: number) => (
        <InputNumber
          value={value}
          onChange={(val) => handleProductChange(index, 'soLuong', val || 1)}
          min={1}
          disabled={isView}
          style={{ width: '100%' }}
        />
      ),
    },
    {
      title: 'Đơn giá',
      dataIndex: 'gia',
      width: 150,
      render: (value: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value),
    },
    {
      title: 'Thành tiền',
      dataIndex: 'thanhTien',
      width: 150,
      render: (value: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value),
    },
    {
      title: 'Thao tác',
      width: 80,
      render: (_: any, record: ChiTietDonHang, index: number) => (
        !isView && (
          <Button type="link" danger onClick={() => handleRemoveProduct(index)}>
            Xóa
          </Button>
        )
      ),
    },
  ];

  const isView = props?.isView || false;
  const totalAmount = selectedProducts.reduce((sum, item) => sum + item.thanhTien, 0);

  return (
    <Card title={(edit ? 'Chỉnh sửa ' : isView ? 'Xem chi tiết ' : 'Thêm mới ') + title?.toLowerCase()}>
      {!isView ? (
        <Form onFinish={onFinish} form={form} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="maDonHang"
                label="Mã đơn hàng"
                rules={[...rules.required, ...rules.text, ...rules.length(50)]}
              >
                <Input placeholder="Mã đơn hàng" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="khachHangId"
                label="Khách hàng"
                rules={[...rules.required]}
              >
                <Select placeholder="Chọn khách hàng">
                  {customers.map((c) => (
                    <Select.Option key={c._id} value={c._id}>
                      {c.ma} - {c.ten}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="ngayDatHang"
                label="Ngày đặt hàng"
                rules={[...rules.required]}
              >
                <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="trangThai"
                label="Trạng thái"
                rules={[...rules.required]}
                initialValue={TrangThaiDonHang.CHO_XAC_NHAN}
              >
                <Select placeholder="Chọn trạng thái">
                  <Select.Option value={TrangThaiDonHang.CHO_XAC_NHAN}>Chờ xác nhận</Select.Option>
                  <Select.Option value={TrangThaiDonHang.DANG_GIAO}>Đang giao</Select.Option>
                  <Select.Option value={TrangThaiDonHang.HOAN_THANH}>Hoàn thành</Select.Option>
                  <Select.Option value={TrangThaiDonHang.HUY}>Hủy</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="ghiChu"
            label="Ghi chú"
          >
            <Input.TextArea placeholder="Ghi chú" rows={3} />
          </Form.Item>

          <Card title="Sản phẩm trong đơn hàng" size="small" style={{ marginBottom: 16 }}>
            {!isView && (
              <Button type="dashed" onClick={handleAddProduct} style={{ marginBottom: 16 }}>
                + Thêm sản phẩm
              </Button>
            )}
            <Table
              dataSource={selectedProducts}
              columns={productColumns}
              pagination={false}
              rowKey={(record: any, index?: number) => index?.toString() || ''}
              size="small"
              scroll={{ x: 'max-content' }}
            />
            <div style={{ marginTop: 16, textAlign: 'right', fontSize: 16, fontWeight: 'bold' }}>
              Tổng tiền: {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalAmount)}
            </div>
          </Card>

          <div className="form-footer">
            <Button loading={formSubmiting} htmlType="submit" type="primary">
              {!edit ? 'Thêm mới' : 'Lưu lại'}
            </Button>
            <Button onClick={() => setVisibleForm(false)}>Hủy</Button>
          </div>
        </Form>
      ) : (
        <Descriptions bordered column={2}>
          <Descriptions.Item label="Mã đơn hàng">{record?.maDonHang}</Descriptions.Item>
          <Descriptions.Item label="Khách hàng">{record?.khachHangInfo?.ten}</Descriptions.Item>
          <Descriptions.Item label="Ngày đặt hàng">{moment(record?.ngayDatHang).format('DD/MM/YYYY')}</Descriptions.Item>
          <Descriptions.Item label="Trạng thái">
            <span style={{
              padding: '4px 12px',
              borderRadius: '4px',
              backgroundColor: record?.trangThai === 'Hoàn thành' ? '#52c41a' : 
                              record?.trangThai === 'Đang giao' ? '#1890ff' :
                              record?.trangThai === 'Chờ xác nhận' ? '#faad14' : '#f5222d',
              color: 'white'
            }}>
              {record?.trangThai}
            </span>
          </Descriptions.Item>
          <Descriptions.Item label="Tổng tiền" span={2}>
            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(record?.tongTien || 0)}
          </Descriptions.Item>
          <Descriptions.Item label="Ghi chú" span={2}>{record?.ghiChu || '-'}</Descriptions.Item>
        </Descriptions>
      )}
    </Card>
  );
};

export default FormDonHang;
