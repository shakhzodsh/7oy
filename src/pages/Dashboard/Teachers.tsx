import { useEffect, useState } from "react";
import { Button, Input } from "antd";
import { PlusCircleOutlined } from "@ant-design/icons";
import instance from "../../hooks/instance";
import CustomTable from "../../components/CustomTable";
import { Caption } from "../../components";
import { debounce } from "../../hooks";
import { useNavigate } from "react-router-dom";

interface Teacher {
  id: number;
  full_name: string;
  email: string;
  phone: string;
}

const Teachers = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const name = debounce(search, 1000);

  const token = localStorage.getItem("token") || "";
  const api = instance(token);

  const getTeachers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/teachers", {
        params: { name },
      });
      setData(res.data?.data || res.data);
    } catch (error) {
      console.error("Teachers error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTeachers();
  }, [name]);

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
    },
    {
      title: "Teacher Name",
      dataIndex: "full_name",
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "Phone",
      dataIndex: "phone",
    },
  ];

  return (
    <div className="p-5">
      {/* Caption xuddi Groups kabi */}
      <Caption
        icon={<PlusCircleOutlined />}
        count={data.length}
        title="Teachers"
      />

      {/* Search */}
      <div className="flex gap-3 my-5">
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-70!"
          size="large"
          allowClear
          placeholder="Search teacher by name"
        />
      </div>

      <CustomTable columns={columns} data={data} loading={loading} />
    </div>
  );
};

export default Teachers;
