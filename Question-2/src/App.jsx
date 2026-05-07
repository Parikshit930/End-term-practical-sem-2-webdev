import { useContext }  from "react";
import StudentContext from "./context/StudentContext.jsx";

const studentData = {
  name: "Parikshit Chauhan",
  course: "Web Development 2",
  semester: "Semester 2",
  topic: "React Context API",
};

function ParentComponent() {
  return (
    <StudentContext.Provider value={studentData}>
      <main className="app-shell">
        <section className="intro-panel">
          <p className="eyebrow">Parent Component</p>
          <h1>Context API Demonstration</h1>
          <p>
            The parent provides student data once, and the deeply nested child
            reads it without props being passed through every level.
          </p>
        </section>

        <ComponentTree />
      </main>
    </StudentContext.Provider>
  );
}

function ComponentTree() {
  return (
    <section className="component-tree" aria-label="Component tree">
      <div className="tree-level provider-level">
        <span className="level-label">Provider</span>
        <strong>StudentContext.Provider</strong>
      </div>

      <IntermediateComponent />
    </section>
  );
}

function IntermediateComponent() {
  return (
    <div className="tree-level branch-level">
      <span className="level-label">Nested Parent</span>
      <strong>IntermediateComponent</strong>
      <NestedChildComponent />
    </div>
  );
}

function NestedChildComponent() {
  const student = useContext(StudentContext);

  return (
    <article className="tree-level child-level">
      <span className="level-label">Nested Child</span>
      <strong>NestedChildComponent</strong>

      <dl className="student-details">
        <div>
          <dt>Name</dt>
          <dd>{student.name}</dd>
        </div>
        <div>
          <dt>Course</dt>
          <dd>{student.course}</dd>
        </div>
        <div>
          <dt>Semester</dt>
          <dd>{student.semester}</dd>
        </div>
        <div>
          <dt>Topic</dt>
          <dd>{student.topic}</dd>
        </div>
      </dl>
    </article>
  );
}

export default function App() {
  return <ParentComponent />;
}