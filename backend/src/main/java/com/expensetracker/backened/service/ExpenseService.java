
package com.expensetracker.backened.service;

import com.expensetracker.backened.entity.Expense;
import com.expensetracker.backened.repository.ExpenseRepository;

import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ExpenseService {

    private final ExpenseRepository repository;

    public ExpenseService(ExpenseRepository repository) {
        this.repository = repository;
    }

    public List<Expense> getAllExpenses() {
        return repository.findAll();
    }

    public Expense addExpense(Expense expense) {
        return repository.save(expense);
    }

    public Expense updateExpense(Long id, Expense updatedExpense) {

        Expense existingExpense = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Expense not found with id: " + id));

        existingExpense.setTitle(updatedExpense.getTitle());
        existingExpense.setAmount(updatedExpense.getAmount());
        existingExpense.setCategory(updatedExpense.getCategory());
        existingExpense.setDate(updatedExpense.getDate());
        existingExpense.setDescription(updatedExpense.getDescription());

        return repository.save(existingExpense);
    }
    public List<Expense> searchByCategory(String category) {
    return repository.findByCategoryIgnoreCase(category);
}

public List<Expense> searchByTitle(String title) {
    return repository.findByTitleContainingIgnoreCase(title);
}



    public void deleteExpense(Long id) {

        Expense existingExpense = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Expense not found with id: " + id));

        repository.delete(existingExpense);
    }
}
