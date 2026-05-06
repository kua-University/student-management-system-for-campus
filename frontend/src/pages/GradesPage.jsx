import { useEffect, useState } from "react";
import DataTable from "../components/data/DataTable";
import FormField from "../components/ui/FormField";
import SectionHeader from "../components/ui/SectionHeader";
import { useAuth } from "../context/AuthContext";
import { getGrades, updateGradeRecord } from "../services/mockApi";

function GradesPage() {
  const { user } = useAuth();
  const [grades, setGrades] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [editValues, setEditValues] = useState({ score: "", grade: "", remark: "" });

  useEffect(() => {
    getGrades().then((rows) => {
      setGrades(rows);
      if (rows[0]) {
        setSelectedId(rows[0].id);
        setEditValues({
          score: rows[0].score,
          grade: rows[0].grade,
          remark: rows[0].remark,
        });
      }
    });
  }, [user]);

  const canEdit = user.role === "Admin" || user.role === "Instructor";
  const selectedRecord = grades.find((row) => row.id === selectedId);

  const handleRecordChange = (event) => {
    const nextId = event.target.value;
    setSelectedId(nextId);
    const nextRecord = grades.find((row) => row.id === nextId);
    if (nextRecord) {
      setEditValues({
        score: nextRecord.score,
        grade: nextRecord.grade,
        remark: nextRecord.remark,
      });
    }
  };

  const handleEditChange = (event) => {
    const { name, value } = event.target;
    setEditValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const updatedRecord = await updateGradeRecord(selectedId, editValues);
    setGrades((current) => current.map((row) => (row.id === selectedId ? updatedRecord : row)));
  };

  return (
    <div className={`page-grid ${canEdit ? "two-column" : ""}`}>
      <section>
        <SectionHeader
          title="Gradebook"
          description={
            canEdit
              ? "Readable grade summaries with role-based update tools."
              : "Students can only see their own grades here."
          }
        />
        <DataTable
          columns={[
            { key: "student", label: "Student" },
            { key: "course", label: "Course" },
            { key: "score", label: "Score" },
            {
              key: "grade",
              label: "Grade",
              render: (value) => <span className="pill success">{value}</span>,
            },
            { key: "remark", label: "Remark" },
          ]}
          rows={grades}
        />
      </section>
      {canEdit ? (
        <section className="info-panel">
          <SectionHeader
            title="Update grades"
            description="Only admins and instructors can change score details."
          />
          <form className="stack-form" onSubmit={handleSubmit}>
            <FormField
              label="Record"
              name="selectedId"
              as="select"
              value={selectedId}
              onChange={handleRecordChange}
              options={grades.map((row) => ({
                value: row.id,
                label: `${row.student} - ${row.course}`,
              }))}
            />
            <FormField
              label="Score"
              name="score"
              type="number"
              value={editValues.score}
              onChange={handleEditChange}
            />
            <FormField
              label="Grade"
              name="grade"
              value={editValues.grade}
              onChange={handleEditChange}
              placeholder="A"
            />
            <FormField
              label="Remark"
              name="remark"
              value={editValues.remark}
              onChange={handleEditChange}
              placeholder="Excellent progress"
            />
            {selectedRecord ? (
              <p className="helper-copy">
                Editing grade record for {selectedRecord.student} in {selectedRecord.course}.
              </p>
            ) : null}
            <button className="primary-button" type="submit" disabled={!selectedId}>
              Save grade
            </button>
          </form>
        </section>
      ) : null}
    </div>
  );
}

export default GradesPage;
