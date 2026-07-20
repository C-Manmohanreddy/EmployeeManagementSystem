package com.mits.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.mits.exception.EmployeeNotFoundException;
import com.mits.model.Employee;
import com.mits.repository.EmployeeRepository;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository repository;

    public Employee save(Employee employee) {
        return repository.save(employee);
    }

    public List<Employee> getAll() {
        return repository.findAll();
    }

    public Employee getById(Integer id) {
        return repository.findById(id)
                .orElseThrow();
    }

    public Employee update(Integer id, Employee employee) {

        Employee emp = getById(id);

        emp.setName(employee.getName());
        emp.setEmail(employee.getEmail());
        emp.setDepartment(employee.getDepartment());
        emp.setDesignation(employee.getDesignation());
        emp.setSalary(employee.getSalary());
        emp.setPhone(employee.getPhone());

        return repository.save(emp);
    }

    public String delete(Integer id) {

        repository.delete(getById(id));

        return "Employee Deleted Successfully";
    }

    public List<Employee> getDepartment(String department) {
        return repository.findByDepartment(department);
    }

    public List<Employee> getSalary(Double min, Double max) {
        return repository.findBySalaryBetween(min, max);
    }

}