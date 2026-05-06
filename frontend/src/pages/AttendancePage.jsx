import { useEffect, useState } from "react";
import DataTable from "../components/data/DataTable";
import FormField from "../components/ui/FormField";
import SectionHeader from "../components/ui/SectionHeader";
import { useAuth } from "../context/AuthContext";
import { getAttendance, updateAttendanceRecord } from "../services/mockApi";

function AttendancePage() {
  const { user } = useAuth();
  const [attendanceRows, setAttendanceRows] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [editValues, setEditValues] = useState({ sessionsHeld: "0", present: "0" });

  useEffect(() => {
    getAttendance().then((rows) => {
      setAttendanceRows(rows);
      if (rows[0]) {
        setSelectedId(rows[0].id);
        setEditValues({
          sessionsHeld: String(rows[0].sessionsHeld),
          present: String(rows[0].present),
        });
      }
    });
  }, [user]);

  const canEdit = user.role === "Admin" || user.role === "Instructor";
  const selectedRecord = attendanceRows.find((row) => row.id === selectedId);

  const handleRecordChange = (event) => {
    const nextId = event.target.value;
    setSelectedId(nextId);
    const nextRecord = attendanceRows.find((row) => row.id === nextId);
    if (nextRecord) {
      setEditValues({
        sessionsHeld: String(nextRecord.sessionsHeld),
        present: String(nextRecord.present),
      });
    }
  };

  const handleEditChange = (event) => {
    const { name, value } = event.target;
    setEditValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const updatedRecord = await updateAttendanceRecord(selectedId, {
      sessionsHeld: Number(editValues.sessionsHeld),
      present: Number(editValues.present),
    });
    setAttendanceRows((current) =>
      current.map((row) => (row.id === selectedId ? updatedRecord : row)),
    );
  };

  return (
    <div className={`page-grid ${canEdit ? "two-column" : ""}`}>
      <section>
        <SectionHeader
          title="Attendance register"
          description={
            canEdit
              ? "Track and update student presence across active courses."
              : "Student users do not edit attendance records."
          }
        />
        <DataTable
          columns={[
            { key: "student", label: "Student" },
            { key: "course", label: "Course" },
            { key: "sessionsHeld", label: "Sessions held" },
            { key: "present", label: "Present" },
            {
              key: "rate",
              label: "Rate",
              render: (value) => <span className="pill neutral">{value}</span>,
            },
          ]}
          rows={attendanceRows}
        />
      </section>
      {canEdit ? (
        <section className="info-panel">
          <SectionHeader
            title="Update attendance"
            description="Instructors and admins can edit the selected record."
          />
          <form className="stack-form" onSubmit={handleSubmit}>
            <FormField
              label="Record"
              name="selectedId"
              as="select"
              value={selectedId}
              onChange={handleRecordChange}
              options={attendanceRows.map((row) => ({
                value: row.id,
                label: `${row.student} - ${row.course}`,
              }))}
            />
            <FormField
              label="Sessions held"
              name="sessionsHeld"
              type="number"
              value={editValues.sessionsHeld}
              onChange={handleEditChange}
            />
            <FormField
              label="Present"
              name="present"
              type="number"
              value={editValues.present}
              onChange={handleEditChange}
            />
            {selectedRecord ? (
              <p className="helper-copy">
                Current student: {selectedRecord.student}. Rate updates automatically when you save.
              </p>
            ) : null}
            <button className="primary-button" type="submit" disabled={!selectedId}>
              Save attendance
            </button>
          </form>
        </section>
      ) : null}
    </div>
  );
}

export default AttendancePage;
