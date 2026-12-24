// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/// @title Student Management
/// @notice Stores, updates and retrieves student records
contract StudentManagement {
    struct Student {
        uint id;
        string name;
        uint age;
        string department;
    }

    // student id => student record
    mapping(uint => Student) private students;

    // student id => true once the student has been added
    mapping(uint => bool) private studentExists;

    event StudentAdded(uint indexed id, string name, uint age, string department);
    event StudentUpdated(uint indexed id, string name, uint age, string department);

    // Stops a function from running if the student was never added
    modifier onlyExisting(uint _id) {
        require(studentExists[_id], "Student does not exist");
        _;
    }

    /// @notice Add a new student (the id must not already be in use)
    function addStudent(
        uint _id,
        string memory _name,
        uint _age,
        string memory _department
    ) public {
        require(!studentExists[_id], "Student already exists");

        students[_id] = Student(_id, _name, _age, _department);
        studentExists[_id] = true;

        emit StudentAdded(_id, _name, _age, _department);
    }

    /// @notice Update the name, age and department of an existing student
    function updateStudent(
        uint _id,
        string memory _name,
        uint _age,
        string memory _department
    ) public onlyExisting(_id) {
        Student storage student = students[_id];
        student.name = _name;
        student.age = _age;
        student.department = _department;

        emit StudentUpdated(_id, _name, _age, _department);
    }

    /// @notice Retrieve the details of an existing student
    function getStudent(uint _id)
        public
        view
        onlyExisting(_id)
        returns (uint id, string memory name, uint age, string memory department)
    {
        Student storage student = students[_id];
        return (student.id, student.name, student.age, student.department);
    }
}
