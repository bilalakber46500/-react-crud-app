import { useState } from "react";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Bilal" },
  ]);

  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  // ➕ ADD / ✏️ UPDATE
  const handleSubmit = () => {
    if (name.trim() === "") return;

    // UPDATE MODE
    if (editId !== null) {
      setStudents(
        students.map((stu) =>
          stu.id === editId ? { ...stu, name } : stu
        )
      );
      setEditId(null);
      setName("");
      return;
    }

    // ADD MODE
    const newStudent = {
      id: students.length ? students[students.length - 1].id + 1 : 1,
      name,
    };

    setStudents([...students, newStudent]);
    setName("");
  };

  // ❌ DELETE
  const deleteStudent = (id) => {
    setStudents(students.filter((stu) => stu.id !== id));
  };

  // ✏️ EDIT
  const editStudent = (stu) => {
    setName(stu.name);
    setEditId(stu.id);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">

      <div className="w-full max-w-2xl bg-white shadow-lg rounded-lg p-6">

        {/* TITLE */}
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-700">
          Student Management System
        </h1>

        {/* FORM */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={name}
            placeholder="Enter student name"
            className="flex-1 border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => setName(e.target.value)}
          />

          <button
            onClick={handleSubmit}
            className={`px-4 py-2 text-white rounded ${
              editId !== null ? "bg-green-600" : "bg-blue-600"
            }`}
          >
            {editId !== null ? "Update" : "Add"}
          </button>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full border rounded overflow-hidden">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-2">ID</th>
                <th>Name</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.map((stu) => (
                <tr key={stu.id} className="border-t hover:bg-gray-50">
                  <td className="p-2">{stu.id}</td>
                  <td>{stu.name}</td>
                  <td className="text-center">

                    <button
                      onClick={() => editStudent(stu)}
                      className="bg-yellow-500 text-white px-3 py-1 mr-2 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteStudent(stu.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>

                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
}

export default App;
