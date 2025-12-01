import React, { useState, useEffect, useContext, useReducer, createContext } from 'react';

// Task 1.1: Create FetchUser component with useEffect
// Should show "Loading..." initially, then after 100ms show "User ID: [userId]"


// Task 1.2: Create DocumentTitle component that updates document.title


// Task 1.3: Create WindowResize component that tracks window width


// Task 2.1: Create ThemeContext, ThemeProvider, and ThemeDisplay


// Task 2.2: Create UserContext, UserProvider, and UserInfo


// Task 3.1: Create TodoList component using useReducer


// Task 3.2: Create ShoppingCart component using useReducer


// Task 4.1: Create useCounter custom hook and CounterWithHook component


// Task 4.2: Create useLocalStorage custom hook and PersistentInput component


// Task 5.1: Create withLoading HOC, DataDisplay, and DataDisplayWithLoading


// Task 5.2: Create withAuth HOC, ProtectedContent, and ProtectedContentWithAuth


// Export all components and hooks
export {
    FetchUser,
    DocumentTitle,
    WindowResize,
    ThemeContext,
    ThemeProvider,
    ThemeDisplay,
    UserContext,
    UserProvider,
    UserInfo,
    TodoList,
    ShoppingCart,
    useCounter,
    CounterWithHook,
    useLocalStorage,
    PersistentInput,
    withLoading,
    DataDisplay,
    DataDisplayWithLoading,
    withAuth,
    ProtectedContent,
    ProtectedContentWithAuth
};
