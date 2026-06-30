function userTable({ users, deleteUser, editData }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Mobile</th>
            <th>Email</th>
            <th>Gender</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="5">No Data</td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.mobile}</td>
                <td>{user.email}</td>
                <td>{user.gender}</td>

                <td>
                  <button className="edit" onClick={() => editData(user)}>
                    Edit
                  </button>

                  <button
                    className="delete"
                    onClick={() => {
                      if (
                        window.confirm(
                          "Are you sure you want to delete this user?",
                        )
                      ) {
                        deleteUser(user.id);
                      }
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default userTable;
