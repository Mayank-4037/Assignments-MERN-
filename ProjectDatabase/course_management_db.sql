create database course_management_db;
use course_management_db;


create table courses(
course_id int primary key,
course_name varchar(150) not null,
description text,
start_date date not null,
end_date date ,
total_planned_hours decimal(8,2) check(total_planned_hours>0),
status enum('Completed','Upcomming','Ongoing') default 'Upcomming',


constraint end_date_violated check(start_date<end_date)
);
/*------------------------------------------------------------------------*/
create table users(
user_id int primary key,
name varchar(100) not null,
email varchar(100)unique not null,
password varchar(255) not null,
phone varchar(15) not null,
designation varchar(100),
role enum('Staff','Admin'),
status enum('Active','Inactive') default 'Inactive'
);

/*--------------------------------------------------------------------------------*/

create table modules(
module_id int primary key,
course_id int,
module_name varchar(150) not null,
description text,
planned_hours decimal(8,2) check(planned_hours>0),
status enum('Completed','Upcomming','Ongoing') default 'upcomming',
constraint foreign key courseid_fk(course_id) references course(course_id)
on delete cascade on update cascade
);

/*--------------------------------------------------------------------------------------------*/

create table schedules(
schedule_id int primary key,
course_id int ,
module_id int ,
staff_id int ,
schedule_date date not null,
start_time time not null,
end_time time,
session_type enum('Theory','Practicle') default 'Theory',
topic varchar(255),
status enum('Approved','Pending') default 'Pending',
created_by int not null,
created_at timestamp DEFAULT CURRENT_TIMESTAMP,
 
 
FOREIGN KEY (course_id) REFERENCES courses(course_id)
on delete cascade on update cascade,

FOREIGN KEY (module_id) REFERENCES modules(module_id)
on delete cascade on update cascade,

FOREIGN KEY (staff_id)  REFERENCES users(user_id)
on delete cascade on update cascade,

FOREIGN KEY (created_by) REFERENCES users(user_id)
on delete cascade on update cascade,

CHECK (end_time > start_time)

);


/*---------------------------------------------------------------------------------------------------------*/


create table teaching_logs(
log_id int primary key,
schedule_id int,
staff_id int,
topics_covered text,
actual_start_time time,
actual_end_time time,
hours_completed decimal(5,2) check(hours_completed>0),
remark text,
status enum('Approve','Reject'),
reviewed_by int ,
rejection_reason text,
reviewed_at timestamp,
submitted_at timestamp,
updated_at timestamp,

constraint foreign key schid_fk (schedule_id) references schedules(schedule_id),
constraint foreign key revby_fk (reviewed_by) references users(user_id),
constraint foreign key staff_fk (staff_id) references users(user_id)
on delete cascade on update cascade

);


/*-------------------------------------------------------------------------------------------------------------------------------------*/

