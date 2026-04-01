import { useEffect, useState } from "react";
import { Button, Input } from "antd";
import { PlusCircleOutlined } from "@ant-design/icons";
import instance from "../../hooks/instance";
import CustomTable from "../../components/CustomTable";
import { Caption } from "../../components";
import { debounce } from "../../hooks";
import { useNavigate } from "react-router-dom";

interface Student {
  id: number;
  full_name: string;
  email: string;
  phone: string;
}

const Students = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const name = debounce(search, 1000);

  const token = localStorage.getItem("token") || "";
  const api = instance(token);

  const getStudents = async () => {
    try {
      setLoading(true);
      const res = await api.get("/students", {
        params: { name },
      });
      setData(res.data?.data || res.data);
    } catch (error) {
      console.error("Students error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getStudents();
  }, [name]);

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
    },
    {
      title: "Student Name",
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
      <Caption
        icon={<PlusCircleOutlined />}
        count={data.length}
        title="Students"
      />

      <div className="flex gap-3 my-5">
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-70!"
          size="large"
          allowClear
          placeholder="Search student by name"
        />
      </div>

      <CustomTable columns={columns} data={data} loading={loading} />
    </div>
  );
};

export default Students;