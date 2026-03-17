import { useState, useEffect, useMemo } from 'react';
import StudentModal from '../components/StudentModal';
import ConfirmDialog from '../components/ConfirmDialog';
// Duplicate import removed
import { getAllStudents, createStudent, updateStudent, deleteStudent } from '../services/studentService.js';
import './Students.css';

// --- Mock local data (replace with real API calls via studentService.js) ---


export default function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState(null);

  // ---- Toast helper ----
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ---- Fetch students from backend ----
  const fetchStudents = async () => {
    try {
      const data = await getAllStudents();
      setStudents(data);
    } catch {
      showToast('Failed to fetch students', 'error');
    }
  };

  useEffect(() => {
    fetchStudents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- Filtered list ----
  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return students.filter(
      (s) =>
        (s.name && s.name.toLowerCase().includes(q)) ||
        (s.email && s.email.toLowerCase().includes(q)) ||
        (s.age && String(s.age).includes(q)) ||
        (s.address && s.address.toLowerCase().includes(q))
    );
  }, [students, search]);

  // ---- CRUD Handlers ----
  const handleAdd = () => { setEditData(null); setIsModalOpen(true); };

  const handleEdit = (student) => { setEditData(student); setIsModalOpen(true); };

  const handleModalSubmit = async (formData) => {
    try {
      if (editData) {
        await updateStudent(editData.id, formData);
        showToast(`✏️ ${formData.name} updated successfully!`);
      } else {
        await createStudent(formData);
        showToast(`✅ ${formData.name} added successfully!`);
      }
      setIsModalOpen(false);
      fetchStudents();
    } catch {
      showToast('Failed to save student', 'error');
    }
  };

  const handleDeleteClick = (student) => setDeleteTarget(student);

  const handleDeleteConfirm = async () => {
    try {
      await deleteStudent(deleteTarget.id);
      showToast(`🗑️ ${deleteTarget.name} deleted.`, 'error');
      setDeleteTarget(null);
      fetchStudents();
    } catch {
      showToast('Failed to delete student', 'error');
    }
  };

  return (
    <div className="students-page">
      {/* Header */}
      <div className="page-header">
        <div className="header-text">
          <h1>Student Management</h1>
          <p>Manage student records — Add, view, edit, and delete students.</p>
        </div>
        <button className="btn-add" onClick={handleAdd}>
          <span>+</span> Add Student
        </button>
      </div>

      {/* Stats bar */}
      <div className="stats-bar">
        <div className="stat-card">
          <span className="stat-number">{students.length}</span>
          <span className="stat-label">Total Students</span>
        </div>
        <div className="stat-card accent">
          <span className="stat-number">{filtered.length}</span>
          <span className="stat-label">Showing</span>
        </div>
      </div>

      {/* Search */}
      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="search"
          placeholder="Search by name, email, age, or address..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button className="search-clear" onClick={() => setSearch('')}>✕</button>
        )}
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>#ID</th>
              <th>Full Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="empty-row">
                  <div className="empty-state">
                    <span>🎓</span>
                    <p>No students found{search ? ' for your search' : ''}.</p>
                  </div>
                </td>
              </tr>
            ) : (
              filtered.map((student, idx) => (
                <tr key={student.id} style={{ animationDelay: `${idx * 0.04}s` }}>
                  <td><span className="id-badge">#{student.id}</span></td>
                  <td>
                    <div className="name-cell">
                      <div className="avatar">{(student.name || '?').charAt(0).toUpperCase()}</div>
                      <span>{student.name}</span>
                    </div>
                  </td>
                  <td><span className="age-badge">{student.age} yrs</span></td>
                  <td>
                    <a href={`mailto:${student.email}`} className="email-link">
                      {student.email}
                    </a>
                  </td>
                  <td className="address-cell">{student.address}</td>
                  <td>
                    <div className="action-btns">
                      <button
                        className="btn-icon edit"
                        title="Edit"
                        onClick={() => handleEdit(student)}
                      >
                        ✏️
                      </button>
                      <button
                        className="btn-icon delete"
                        title="Delete"
                        onClick={() => handleDeleteClick(student)}
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="table-footer">
        Showing <strong>{filtered.length}</strong> of <strong>{students.length}</strong> students
      </p>

      {/* Modals */}
      <StudentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleModalSubmit}
        editData={editData}
      />
      <ConfirmDialog
        isOpen={!!deleteTarget}
        studentName={deleteTarget?.name}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />

      {/* Toast */}
      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}
