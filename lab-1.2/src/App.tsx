import { Routes, Route, Navigate } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import './App.css'

import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { Organization } from './components/Organization'
import { EmployeeDirectory } from './components/EmployeeDirectory'
import { EmployeeForm } from './components/EmployeeForm'

import type { Employee } from './types/Employee'
import { employeeService } from './services/employeeService'

function App() {
  const queryClient = useQueryClient()

  const { data } = useQuery({
    queryKey: ['employeeData'],
    queryFn: () => employeeService.getEmployeeData()
  })

  const employees = data?.employees ?? []
  const departments = data?.departments ?? []

  function addEmployee(employee: Employee) {
    queryClient.setQueryData(
      ['employeeData'],
      (currentData: typeof data) => {
        if (!currentData) return currentData

        return {
          ...currentData,
          employees: [...currentData.employees, employee]
        }
      }
    )
  }

  return (
    <>
      <Header />
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/employees" replace />} />

        <Route
          path="/employees"
          element={
            <>
              <EmployeeDirectory employees={employees} />

              <EmployeeForm
                departments={departments}
                onAddEmployee={addEmployee}
              />
            </>
          }
        />

        <Route
          path="/organization"
          element={<Organization />}
        />
      </Routes>

      <Footer />
    </>
  )
}

export default App