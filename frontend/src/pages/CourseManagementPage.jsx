import { useEffect, useState } from "react";
import DataTable from "../components/data/DataTable";
import FormField from "../components/ui/FormField";
import SectionHeader from "../components/ui/SectionHeader";
import { createCourse, getCourses } from "../services/mockApi";

const initialCourse = {
  code: "",
  title: "",
  instructor: "",
  creditUnits: "3",
};

function validateCourse(values) {
  const errors = {};

  if (!values.code.trim()) {
    errors.code = "Course code is required.";
  }
  if (!values.title.trim()) {
    errors.title = "Course title is required.";
  }
  if (!values.instructor.trim()) {
    errors.instructor = "Instructor name is required.";
  }

  return errors;
}

function CourseManagementPage() {
  const [courses, setCourses] = useState([]);
  const [formValues, setFormValues] = useState(initialCourse);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    getCourses().then(setCourses);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateCourse(formValues);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length) {
      return;
    }

    const newCourse = await createCourse(formValues);
    setCourses((current) => [newCourse, ...current]);
    setFormValues(initialCourse);
    setErrors({});
  };

  return (
    <div className="page-grid two-column">
      <section className="info-panel">
        <SectionHeader
          title="Add course"
          description="The form is ready for a future POST request to a backend API."
        />
        <form className="stack-form" onSubmit={handleSubmit}>
          <FormField
            label="Course code"
            name="code"
            value={formValues.code}
            onChange={handleChange}
            placeholder="CSC 431"
            error={errors.code}
          />
          <FormField
            label="Course title"
            name="title"
            value={formValues.title}
            onChange={handleChange}
            placeholder="Mobile Application Development"
            error={errors.title}
          />
          <FormField
            label="Instructor"
            name="instructor"
            value={formValues.instructor}
            onChange={handleChange}
            placeholder="Dr. Ruth Abebe"
            error={errors.instructor}
          />
          <FormField
            label="Credit units"
            name="creditUnits"
            as="select"
            value={formValues.creditUnits}
            onChange={handleChange}
            options={[
              { value: "2", label: "2 Units" },
              { value: "3", label: "3 Units" },
              { value: "4", label: "4 Units" },
            ]}
          />
          <button className="primary-button" type="submit">
            Save course
          </button>
        </form>
      </section>

      <section>
        <SectionHeader
          title="Course catalog"
          description="School of Computing modules with instructor and enrollment details."
        />
        <DataTable
          columns={[
            { key: "code", label: "Code" },
            { key: "title", label: "Course title" },
            { key: "instructor", label: "Instructor" },
            { key: "creditUnits", label: "Units" },
            { key: "enrollment", label: "Enrollment" },
          ]}
          rows={courses}
        />
      </section>
    </div>
  );
}

export default CourseManagementPage;
