package com.cicdproject.backend.model;

import java.time.LocalDateTime;

public class EventDto {
    private Long id;
    private String title;
    private String description;
    private LocalDateTime date;
    private String location;
    private String category;

    // <-- UPDATED FIELDS from primitive to Wrapper class -->
    private Integer capacity;
    private Double ticketPrice;

    public EventDto() {
    }

    public EventDto(Event event) {
        this.id = event.getId();
        this.title = event.getTitle();
        this.description = event.getDescription();
        this.date = event.getDate();
        this.location = event.getLocation();
        this.category = event.getCategory();
        this.capacity = event.getCapacity();
        this.ticketPrice = event.getTicketPrice();
    }

    // Getters
    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public LocalDateTime getDate() {
        return date;
    }

    public String getLocation() {
        return location;
    }

    public String getCategory() {
        return category;
    }

    // <-- UPDATED getters to use Wrapper classes -->
    public Integer getCapacity() {
        return capacity;
    }

    public Double getTicketPrice() {
        return ticketPrice;
    }

    // Setters
    public void setId(Long id) {
        this.id = id;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setDate(LocalDateTime date) {
        this.date = date;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    // <-- UPDATED setters to use Wrapper classes -->
    public void setCapacity(Integer capacity) {
        this.capacity = capacity;
    }

    public void setTicketPrice(Double ticketPrice) {
        this.ticketPrice = ticketPrice;
    }
}