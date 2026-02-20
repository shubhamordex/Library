package com.library.management.repository;

import com.library.management.model.Transaction;
import com.library.management.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    
    List<Transaction> findByUser(User user);
    
    @Query("SELECT t FROM Transaction t WHERE t.user.id = :userId")
    List<Transaction> findByUserId(@Param("userId") Long userId);
    
    @Query("SELECT t FROM Transaction t WHERE t.book.id = :bookId")
    List<Transaction> findByBookId(@Param("bookId") Long bookId);
    
    @Query("SELECT t FROM Transaction t WHERE t.status = :status")
    List<Transaction> findByStatus(Transaction.TransactionStatus status);
    
    @Query("SELECT t FROM Transaction t WHERE t.user.id = :userId AND t.status = :status")
    List<Transaction> findByUserIdAndStatus(@Param("userId") Long userId, 
                                             @Param("status") Transaction.TransactionStatus status);
    
    @Query("SELECT t FROM Transaction t WHERE t.status = 'ISSUED' AND t.dueDate < :date")
    List<Transaction> findOverdueTransactions(@Param("date") LocalDate date);
    
    @Query("SELECT t FROM Transaction t WHERE t.status = 'ISSUED' AND t.dueDate < CURRENT_DATE")
    List<Transaction> findAllOverdue();
    
    @Query("SELECT t FROM Transaction t WHERE t.user.id = :userId AND t.status = 'ISSUED'")
    List<Transaction> findActiveTransactionsByUserId(@Param("userId") Long userId);
    
    @Query("SELECT t FROM Transaction t WHERE t.book.id = :bookId AND t.status = 'ISSUED'")
    Optional<Transaction> findActiveTransactionByBookId(@Param("bookId") Long bookId);
    
    @Query("SELECT SUM(t.fineAmount) FROM Transaction t WHERE t.user.id = :userId AND t.finePaid = false")
    Double getTotalFineByUserId(@Param("userId") Long userId);
    
    @Query("SELECT t FROM Transaction t WHERE t.user.id = :userId AND t.finePaid = false")
    List<Transaction> findUnpaidFinesByUserId(@Param("userId") Long userId);
    
    Page<Transaction> findByUserId(Long userId, Pageable pageable);
}
