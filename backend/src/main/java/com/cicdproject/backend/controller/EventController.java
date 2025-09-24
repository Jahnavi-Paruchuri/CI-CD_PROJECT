package com.cicdproject.backend.controller;

import com.cicdproject.backend.model.Attendee;
import com.cicdproject.backend.model.AttendeeDto;
import com.cicdproject.backend.model.Event;
import com.cicdproject.backend.model.EventDto;
import com.cicdproject.backend.model.User;
import com.cicdproject.backend.repository.AttendeeRepository;
import com.cicdproject.backend.repository.EventRepository;
import com.cicdproject.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/events")
@RequiredArgsConstructor
public class EventController {

    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final AttendeeRepository attendeeRepository;

    private User getAuthenticatedUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String currentUsername = authentication.getName();
        return userRepository.findByEmail(currentUsername)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found"));
    }

    @GetMapping
    public List<EventDto> getUserEvents() {
        User user = getAuthenticatedUser();
        return eventRepository.findByUserId(user.getId())
                .stream()
                .map(EventDto::new)
                .collect(Collectors.toList());
    }

    @PostMapping
    public Event createEvent(@RequestBody Event event) {
        User user = getAuthenticatedUser();
        event.setUser(user);
        return eventRepository.save(event);
    }

    @GetMapping("/{eventId}/attendees")
    public List<Attendee> getEventAttendees(@PathVariable Long eventId) {
        return attendeeRepository.findByEventId(eventId);
    }

    @PostMapping("/{eventId}/attendees")
    public Attendee registerAttendee(@PathVariable Long eventId, @RequestBody Attendee attendee) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Event not found"));
        attendee.setEvent(event);
        attendee.setRegisteredOn(LocalDateTime.now());
        return attendeeRepository.save(attendee);
    }

    @GetMapping("/all/attendees")
    public List<AttendeeDto> getAllUserAttendees() {
        User user = getAuthenticatedUser();
        return attendeeRepository.findByEvent_User_Id(user.getId())
                .stream()
                .map(AttendeeDto::new)
                .collect(Collectors.toList());
    }

    @GetMapping("/{eventId}")
    public ResponseEntity<EventDto> getEventById(@PathVariable Long eventId) {
        User user = getAuthenticatedUser();
        return eventRepository.findById(eventId)
                .filter(event -> event.getUser().getId().equals(user.getId()))
                .map(EventDto::new)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{eventId}")
    public ResponseEntity<EventDto> updateEvent(@PathVariable Long eventId, @RequestBody EventDto eventDetails) {
        User user = getAuthenticatedUser();
        return eventRepository.findById(eventId)
                .filter(event -> event.getUser().getId().equals(user.getId())) // Security check
                .map(existingEvent -> {
                    existingEvent.setTitle(eventDetails.getTitle());
                    existingEvent.setDescription(eventDetails.getDescription());
                    existingEvent.setDate(eventDetails.getDate());
                    existingEvent.setLocation(eventDetails.getLocation());

                    // <-- ADDED THESE MISSING LINES -->
                    existingEvent.setCategory(eventDetails.getCategory());
                    existingEvent.setCapacity(eventDetails.getCapacity());
                    existingEvent.setTicketPrice(eventDetails.getTicketPrice());
                    // Note: Status is not yet a field in Event.java

                    Event updatedEvent = eventRepository.save(existingEvent);
                    return ResponseEntity.ok(new EventDto(updatedEvent));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{eventId}")
    public ResponseEntity<Void> deleteEvent(@PathVariable Long eventId) {
        User user = getAuthenticatedUser();
        return eventRepository.findById(eventId)
                .filter(event -> event.getUser().getId().equals(user.getId())) // Security check
                .map(event -> {
                    eventRepository.delete(event);
                    return ResponseEntity.noContent().<Void>build(); // HTTP 204 No Content
                })
                .orElse(ResponseEntity.notFound().build());
    }
}