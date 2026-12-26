
package com.expensetracker.backened.repository;

import com.expensetracker.backened.entity.Expense;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    List<Expense> findByCategoryIgnoreCase(String category);

    List<Expense> findByTitleContainingIgnoreCase(String title);

}

