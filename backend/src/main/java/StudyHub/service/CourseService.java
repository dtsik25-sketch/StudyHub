package StudyHub.service;

import org.springframework.stereotype.Service;
import StudyHub.repository.CourseRepository;
import java.util.List;
import StudyHub.entity.Course;

@Service
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course addCourse(Course course) {
        return courseRepository.save(course);
    }
}