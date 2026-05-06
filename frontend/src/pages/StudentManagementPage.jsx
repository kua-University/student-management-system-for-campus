import { useEffect, useState } from "react";
import DataTable from "../components/data/DataTable";
import FormField from "../components/ui/FormField";
import SectionHeader from "../components/ui/SectionHeader";
import { createStudent, getStudents } from "../services/mockApi";

const initialStudent = {
  fullName: "",
  email: "",
  program: "",
  year: "100",
};

function validateStudent(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Student name is required.";
  }
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.program.trim()) {
    errors.program = "Program is required.";
  }

  return errors;
}

function StudentManagementPage() {
  const [students, setStudents] = useState([]);
  const [formValues, setFormValues] = useState(initialStudent);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    getStudents().then(setStudents);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateStudent(formValues);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length) {
      return;
    }

    const newStudent = await createStudent(formValues);
    setStudents((current) => [newStudent, ...current]);
    setFormValues(initialStudent);
    setErrors({});
  };

  return (
    <div className="page-grid two-column">
      <section className="info-panel">
        <SectionHeader
          title="Add student"
          description="Create student records with mock validation and service calls."
        />
        <form className="stack-form" onSubmit={handleSubmit}>
          <FormField
            label="Full name"
            name="fullName"
            value={formValues.fullName}
            onChange={handleChange}
            placeholder="Mulugeta Desta"
            error={errors.fullName}
          />
          <FormField
            label="Email"
            name="email"
            type="email"
            value={formValues.email}
            onChange={handleChange}
            placeholder="mulugeta@smartcampus.edu.et"
            error={errors.email}
          />
          <FormField
            label="Program"
            name="program"
            as="select"
            value={formValues.program}
            onChange={handleChange}
            options={[
              { value: "", label: "Select computing program" },
              { value: "Software Engineering", label: "Software Engineering" },
              { value: "Computer Science", label: "Computer Science" },
              { value: "Information Systems", label: "Information Systems" },
              { value: "Cyber Security", label: "Cyber Security" },
            ]}
            error={errors.program}
          />
          <FormField
            label="Level"
            name="year"
            as="select"
            value={formValues.year}
            onChange={handleChange}
            options={[
              { value: "100", label: "100 Level" },
              { value: "200", label: "200 Level" },
              { value: "300", label: "300 Level" },
              { value: "400", label: "400 Level" },
            ]}
          />
          <button className="primary-button" type="submit">
            Save student
          </button>
        </form>
      </section>

      <section>
        <SectionHeader
          title="Student directory"
          description="Computing students only, with records shaped for future backend APIs."
        />
        <DataTable
          columns={[
            { key: "fullName", label: "Student" },
            { key: "email", label: "Email" },
            { key: "program", label: "Program" },
            { key: "year", label: "Level" },
            { key: "status", label: "Status" },
          ]}
          rows={students}
        />
      </section>
    </div>
  );
}

export default StudentManagementPage;
