
package com.expensetracker.backened.controller;

import com.expensetracker.backened.entity.Expense;
import com.expensetracker.backened.service.ExpenseService;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
@CrossOrigin(origins = "*")
public class ExpenseController {

    private final ExpenseService service;

    public ExpenseController(ExpenseService service) {
        this.service = service;
    }

    @GetMapping
    public List<Expense> getAllExpenses() {
        return service.getAllExpenses();
    }
    @GetMapping("/search/category")
public List<Expense> searchByCategory(@RequestParam String category) {
    return service.searchByCategory(category);
}

@GetMapping("/search/title")
public List<Expense> searchByTitle(@RequestParam String title) {
    return service.searchByTitle(title);
}

    @PostMapping
    public Expense addExpense(@Valid @RequestBody Expense expense) {
        return service.addExpense(expense);
    }

    @PutMapping("/{id}")
    public Expense updateExpense(
            @PathVariable Long id,
            @Valid @RequestBody Expense expense) {
        return service.updateExpense(id, expense);
    }

    @DeleteMapping("/{id}")
    public void deleteExpense(@PathVariable Long id) {
        service.deleteExpense(id);
    }
}
