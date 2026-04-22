import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Tag, Tooltip } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import { type IRecord } from '@/services/DonHang/typing.d';
import Form from './components/Form';

const DonHangPage = () => {
  const { getModel, page, limit, deleteModel, handleEdit, handleView } = useModel('donhang' as any);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Chờ xác nhận':
        return 'orange';
      case 'Đang giao':
        return 'blue';
      case 'Hoàn thành':
        return 'green';
      case 'Hủy':
        return 'red';
      default:
        return 'default';
    }
  };

  const columns: IColumn<IRecord>[] = [
    {
      title: 'Mã đơn hàng',
      dataIndex: 'maDonHang',
      width: 120,
      filterType: 'string',
      sortable: true,
    },
    {
      title: 'Khách hàng',
      dataIndex: 'khachHangInfo',
      width: 200,
      filterType: 'string',
      sortable: true,
      render: (khachHangInfo: any) => khachHangInfo?.ten || '-',
    },
    {
      title: 'Ngày đặt hàng',
      dataIndex: 'ngayDatHang',
      align: 'center',
      width: 150,
      filterType: 'string',
      sortable: true,
      render: (val) => moment(val).format('DD/MM/YYYY'),
    },
    {
      title: 'Tổng tiền',
      dataIndex: 'tongTien',
      align: 'right',
      width: 150,
      filterType: 'string',
      sortable: true,
      render: (val) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      align: 'center',
      width: 150,
      filterType: 'select',
      filterData: ['Chờ xác nhận', 'Đang giao', 'Hoàn thành', 'Hủy'],
      sortable: true,
      render: (status: string) => <Tag color={getStatusColor(status)}>{status}</Tag>,
    },
    {
      title: 'Ghi chú',
      dataIndex: 'ghiChu',
      width: 200,
      ellipsis: true,
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 120,
      fixed: 'right',
      render: (record: IRecord) => (
        <>
          <Tooltip title="Xem chi tiết">
            <Button onClick={() => handleView(record)} type="link" icon={<EyeOutlined />} />
          </Tooltip>
          <Tooltip title="Chỉnh sửa">
            <Button onClick={() => handleEdit(record)} type="link" icon={<EditOutlined />} />
          </Tooltip>
          {record.trangThai === 'Chờ xác nhận' && (
            <Tooltip title="Hủy đơn hàng">
              <Popconfirm
                onConfirm={() => deleteModel(record._id)}
                title="Bạn có chắc chắn muốn hủy đơn hàng này? Chỉ có thể hủy đơn hàng ở trạng thái 'Chờ xác nhận'"
                placement="topLeft"
              >
                <Button danger type="link" icon={<DeleteOutlined />} />
              </Popconfirm>
            </Tooltip>
          )}
        </>
      ),
    },
  ];

  return (
    <TableBase
      columns={columns}
      dependencies={[page, limit]}
      modelName="donhang"
      title="Quản lý đơn hàng"
      Form={Form}
      buttons={{ create: true, reload: true }}
      getData={getModel}
    />
  );
};

export default DonHangPage;
