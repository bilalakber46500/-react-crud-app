import { useState } from "react";
import Layout from "../components/ui/layout/Layout";
import { Button } from "../components/ui/button";

const Home = () => {
  const [name, setName] = useState("");

  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Bilal",
    },
  ]);

  // ADD FUNCTION
  const handleAdd = (e) => {
    e.preventDefault();

    if (!name) return;

    const newStudent = {
      id: Date.now(),
      name: name,
    };

    setStudents([...students, newStudent]);

    setName("");
  };

  // DELETE FUNCTION
  const handleDelete = (id) => {
    const filteredStudents = students.filter(
      (student) => student.id !== id
    );

    setStudents(filteredStudents);
  };

  return (
    <Layout>
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h1 className="text-3xl font-bold mb-4">
          Student Management System
        </h1>

        {/* FORM */}
        <form
          onSubmit={handleAdd}
          className="flex gap-4 mb-6"
        >
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded w-full"
          />

          <Button type="submit">Add</Button>
        </form>

        {/* TABLE */}
        <table className="w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td className="border p-2">
                  {student.id}
                </td>

                <td className="border p-2">
                  {student.name}
                </td>

                <td className="border p-2 flex gap-2">
                  <Button>Edit</Button>

                  <Button
                    variant="destructive"
                    onClick={() =>
                      handleDelete(student.id)
                    }
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
};

export default Home;
