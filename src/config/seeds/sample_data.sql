INSERT INTO teachers (email) VALUES
('teacherA@gov.sg'),
('teacherB@gov.sg'),
('teacherC@gov.sg');

INSERT INTO students (email, is_suspended) VALUES
('studentA@gov.sg', FALSE),
('studentB@gov.sg', FALSE),
('studentC@gov.sg', FALSE),
('studentD@gov.sg', FALSE),
('studentE@gov.sg', FALSE),
('studentF@gov.sg', FALSE),
('studentG@gov.sg', FALSE),
('studentH@gov.sg', FALSE);


INSERT INTO teacher_student (teacher_id, student_id)
SELECT t.id, s.id
FROM teachers t, students s
WHERE t.email = 'teacherA@gov.sg'
AND s.email IN (
  'studentA@gov.sg',
  'studentB@gov.sg',
  'studentC@gov.sg',
  'studentD@gov.sg',
  'studentE@gov.sg'
);

INSERT INTO teacher_student (teacher_id, student_id)
SELECT t.id, s.id
FROM teachers t, students s
WHERE t.email = 'teacherB@gov.sg'
AND s.email IN (
  'studentD@gov.sg',
  'studentE@gov.sg'
);

INSERT INTO teacher_student (teacher_id, student_id)
SELECT t.id, s.id
FROM teachers t, students s
WHERE t.email = 'teacherC@gov.sg'
AND s.email IN (
  'studentF@gov.sg',
  'studentG@gov.sg'
);
