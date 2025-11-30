import React, { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

import employeesData from "../data/employees.json";

export default function EmployeeDashboard() {
  const rowData = employeesData.employees;

  const columnDefs = useMemo(
    () => [
      { headerName: "ID", field: "id", width: 90, filter: true, sortable: true },

      {
        headerName: "Name",
        valueGetter: params =>
          ${params.data.firstName} ${params.data.lastName},
        flex: 1,
        filter: true,
        sortable: true,
      },

      { headerName: "Email", field: "email", flex: 1, filter: true },
      { headerName: "Department", field: "department", filter: true },
      { headerName: "Position", field: "position", filter: true },
      { headerName: "Salary", field: "salary", filter: true, sortable: true },
      { headerName: "Age", field: "age", filter: true, sortable: true },
      { headerName: "Location", field: "location", filter: true },

      {
        headerName: "Active",
        field: "isActive",
        cellRenderer: p => (p.value ? "Yes" : "No"),
        filter: true,
      },

      {
        headerName: "Performance",
        field: "performanceRating",
        filter: true,
        sortable: true,
      },

      {
        headerName: "Projects",
        field: "projectsCompleted",
        filter: true,
        sortable: true,
      },
    ],
    []
  );

  return (
    <div
      className="ag-theme-alpine"
      style={{ height: 600, width: "100%", padding: 20 }}
    >
      <h1 style={{ textAlign: "center", marginBottom: 20 }}>
        Employee Dashboard
      </h1>

      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        pagination={true}
        paginationPageSize={10}
        animateRows={true}
      />
    </div>
  );
}