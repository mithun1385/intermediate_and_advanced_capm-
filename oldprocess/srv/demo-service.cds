using demo from '../db/schema';

@path: 'service/demo'
service DemoService {
  entity Departments as projection on demo.Departments;
  entity Employees   as projection on demo.Employees;
}
