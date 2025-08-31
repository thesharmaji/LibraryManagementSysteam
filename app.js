// Library Management System - Main JavaScript Application
class LibraryManagementSystem {
    constructor() {
        this.books = [];
        this.members = [];
        this.transactions = [];
        this.categories = [
            'Fiction', 'Non-Fiction', 'Science', 'Technology', 'History', 
            'Biography', 'Children\'s Books', 'Reference', 'Educational', 'Literature',
            'Mystery', 'Romance', 'Science Fiction', 'Fantasy', 'Self-Help',
            'Business', 'Health', 'Art', 'Philosophy', 'Religion'
        ];
        this.membershipTypes = ['Regular', 'Student', 'Senior', 'Faculty', 'Staff'];

        this.libraryInfo = {
            name: 'Kavya Libs',
            address: '123 Knowledge Street, Learning City, LC 12345',
            phone: '+1 (555) 123-4567',
            email: 'info@kavyalibs.com',
            website: 'www.kavyalibs.com',
            establishedYear: 2020
        };

        this.settings = {
            loanPeriodDays: 14,
            renewalPeriodDays: 7,
            maxBooksPerMember: 5,
            finePerDay: 1.00,
            maxFineAmount: 50.00,
            reservationPeriodDays: 3
        };

        this.currentPage = 'dashboard';
        this.sortOrder = {};
        this.charts = {};
        this.currentFilters = {};
        this.pagination = {
            books: { page: 1, limit: 10 },
            members: { page: 1, limit: 10 },
            transactions: { page: 1, limit: 10 }
        };

        this.init();
    }

    init() {
        this.loadData();
        this.setupEventListeners();
        this.initializePage();
        this.populateDropdowns();
        this.updateDashboardStats();
        setTimeout(() => this.setupCharts(), 100);
    }

    // Data Management
    loadData() {
        // Load from localStorage or use sample data
        const savedBooks = localStorage.getItem('library_books');
        const savedMembers = localStorage.getItem('library_members');
        const savedTransactions = localStorage.getItem('library_transactions');
        const savedSettings = localStorage.getItem('library_settings');
        const savedLibraryInfo = localStorage.getItem('library_info');

        if (savedBooks) {
            this.books = JSON.parse(savedBooks);
        } else {
            this.loadSampleBooks();
        }

        if (savedMembers) {
            this.members = JSON.parse(savedMembers);
        } else {
            this.loadSampleMembers();
        }

        if (savedTransactions) {
            this.transactions = JSON.parse(savedTransactions);
        } else {
            this.loadSampleTransactions();
        }

        if (savedSettings) {
            this.settings = { ...this.settings, ...JSON.parse(savedSettings) };
        }

        if (savedLibraryInfo) {
            this.libraryInfo = { ...this.libraryInfo, ...JSON.parse(savedLibraryInfo) };
        }
    }

    saveData() {
        localStorage.setItem('library_books', JSON.stringify(this.books));
        localStorage.setItem('library_members', JSON.stringify(this.members));
        localStorage.setItem('library_transactions', JSON.stringify(this.transactions));
        localStorage.setItem('library_settings', JSON.stringify(this.settings));
        localStorage.setItem('library_info', JSON.stringify(this.libraryInfo));
    }

    loadSampleBooks() {
        this.books = [
            { id: 1, isbn: '9780143127741', title: 'The Alchemist', author: 'Paulo Coelho', category: 'Fiction', publisher: 'HarperOne', publicationYear: 2014, totalCopies: 5, availableCopies: 3, description: 'A magical story about following your dreams', location: 'A1-F001', addedDate: '2024-01-15' },
            { id: 2, isbn: '9780307887443', title: 'The Fault in Our Stars', author: 'John Green', category: 'Fiction', publisher: 'Dutton Books', publicationYear: 2012, totalCopies: 4, availableCopies: 2, description: 'A touching story about love and loss', location: 'A1-F002', addedDate: '2024-01-16' },
            { id: 3, isbn: '9780062315007', title: 'Educated', author: 'Tara Westover', category: 'Biography', publisher: 'Random House', publicationYear: 2018, totalCopies: 6, availableCopies: 4, description: 'A memoir about education and family', location: 'B2-B001', addedDate: '2024-01-17' },
            { id: 4, isbn: '9780735211292', title: 'Atomic Habits', author: 'James Clear', category: 'Self-Help', publisher: 'Avery', publicationYear: 2018, totalCopies: 8, availableCopies: 5, description: 'Transform your life with better habits', location: 'C3-S001', addedDate: '2024-01-18' },
            { id: 5, isbn: '9780062316097', title: 'Sapiens', author: 'Yuval Noah Harari', category: 'History', publisher: 'Harper', publicationYear: 2015, totalCopies: 5, availableCopies: 3, description: 'A brief history of humankind', location: 'D4-H001', addedDate: '2024-01-19' },
            { id: 6, isbn: '9780553380163', title: 'A Brief History of Time', author: 'Stephen Hawking', category: 'Science', publisher: 'Bantam', publicationYear: 1988, totalCopies: 4, availableCopies: 4, description: 'From the Big Bang to Black Holes', location: 'E5-S001', addedDate: '2024-01-20' },
            { id: 7, isbn: '9780439708180', title: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', category: 'Fantasy', publisher: 'Scholastic', publicationYear: 1997, totalCopies: 10, availableCopies: 7, description: 'The beginning of the magical journey', location: 'F6-F001', addedDate: '2024-01-21' },
            { id: 8, isbn: '9780486282114', title: '1984', author: 'George Orwell', category: 'Fiction', publisher: 'Dover Publications', publicationYear: 1949, totalCopies: 6, availableCopies: 4, description: 'A dystopian social science fiction novel', location: 'A1-F003', addedDate: '2024-01-22' },
            { id: 9, isbn: '9780062073488', title: 'And Then There Were None', author: 'Agatha Christie', category: 'Mystery', publisher: 'William Morrow', publicationYear: 1939, totalCopies: 5, availableCopies: 3, description: 'Ten strangers, each nursing a grudge', location: 'G7-M001', addedDate: '2024-01-23' },
            { id: 10, isbn: '9780316769174', title: 'The Catcher in the Rye', author: 'J.D. Salinger', category: 'Literature', publisher: 'Little, Brown', publicationYear: 1951, totalCopies: 4, availableCopies: 2, description: 'A coming-of-age story in New York', location: 'H8-L001', addedDate: '2024-01-24' },
            { id: 11, isbn: '9780590353427', title: 'Where the Crawdads Sing', author: 'Delia Owens', category: 'Fiction', publisher: 'G.P. Putnam\'s Sons', publicationYear: 2018, totalCopies: 7, availableCopies: 5, description: 'A mystery and coming-of-age story', location: 'A1-F004', addedDate: '2024-01-25' },
            { id: 12, isbn: '9780345816023', title: 'The Girl on the Train', author: 'Paula Hawkins', category: 'Mystery', publisher: 'Riverhead Books', publicationYear: 2015, totalCopies: 5, availableCopies: 3, description: 'A psychological thriller', location: 'G7-M002', addedDate: '2024-01-26' }
        ];
    }

    loadSampleMembers() {
        this.members = [
            { id: 1, memberId: 'MEM001', firstName: 'John', lastName: 'Smith', email: 'john.smith@email.com', phone: '+1-555-0101', address: '123 Main St, City, State 12345', dateOfBirth: '1985-06-15', membershipDate: '2024-01-10', membershipType: 'Regular', isActive: true, fineAmount: 0.00 },
            { id: 2, memberId: 'MEM002', firstName: 'Sarah', lastName: 'Johnson', email: 'sarah.johnson@email.com', phone: '+1-555-0102', address: '456 Oak Ave, City, State 12346', dateOfBirth: '1992-09-22', membershipDate: '2024-01-12', membershipType: 'Student', isActive: true, fineAmount: 2.00 },
            { id: 3, memberId: 'MEM003', firstName: 'Michael', lastName: 'Brown', email: 'michael.brown@email.com', phone: '+1-555-0103', address: '789 Pine Rd, City, State 12347', dateOfBirth: '1978-03-08', membershipDate: '2024-01-15', membershipType: 'Faculty', isActive: true, fineAmount: 0.00 },
            { id: 4, memberId: 'MEM004', firstName: 'Emily', lastName: 'Davis', email: 'emily.davis@email.com', phone: '+1-555-0104', address: '321 Cedar Ln, City, State 12348', dateOfBirth: '1990-11-30', membershipDate: '2024-01-18', membershipType: 'Regular', isActive: true, fineAmount: 5.00 },
            { id: 5, memberId: 'MEM005', firstName: 'David', lastName: 'Wilson', email: 'david.wilson@email.com', phone: '+1-555-0105', address: '654 Elm St, City, State 12349', dateOfBirth: '1965-07-12', membershipDate: '2024-01-20', membershipType: 'Senior', isActive: true, fineAmount: 0.00 },
            { id: 6, memberId: 'MEM006', firstName: 'Lisa', lastName: 'Anderson', email: 'lisa.anderson@email.com', phone: '+1-555-0106', address: '987 Maple Ave, City, State 12350', dateOfBirth: '1988-04-25', membershipDate: '2024-01-25', membershipType: 'Staff', isActive: true, fineAmount: 1.00 }
        ];
    }

    loadSampleTransactions() {
        const today = new Date();
        const formatDate = (date) => date.toISOString().split('T')[0];

        this.transactions = [
            { 
                id: 1, 
                transactionId: 'TXN001', 
                memberId: 1, 
                bookId: 1, 
                issueDate: formatDate(new Date(today.getTime() - 10 * 24 * 60 * 60 * 1000)), 
                dueDate: formatDate(new Date(today.getTime() + 4 * 24 * 60 * 60 * 1000)), 
                returnDate: null, 
                status: 'issued', 
                fineAmount: 0.00, 
                notes: 'Standard loan' 
            },
            { 
                id: 2, 
                transactionId: 'TXN002', 
                memberId: 2, 
                bookId: 2, 
                issueDate: formatDate(new Date(today.getTime() - 20 * 24 * 60 * 60 * 1000)), 
                dueDate: formatDate(new Date(today.getTime() - 6 * 24 * 60 * 60 * 1000)), 
                returnDate: null, 
                status: 'overdue', 
                fineAmount: 6.00, 
                notes: 'Overdue fine applied' 
            },
            { 
                id: 3, 
                transactionId: 'TXN003', 
                memberId: 3, 
                bookId: 3, 
                issueDate: formatDate(new Date(today.getTime() - 25 * 24 * 60 * 60 * 1000)), 
                dueDate: formatDate(new Date(today.getTime() - 11 * 24 * 60 * 60 * 1000)), 
                returnDate: formatDate(new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000)), 
                status: 'returned', 
                fineAmount: 5.00, 
                notes: 'Returned with fine' 
            },
            { 
                id: 4, 
                transactionId: 'TXN004', 
                memberId: 4, 
                bookId: 4, 
                issueDate: formatDate(new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000)), 
                dueDate: formatDate(new Date(today.getTime() + 9 * 24 * 60 * 60 * 1000)), 
                returnDate: null, 
                status: 'issued', 
                fineAmount: 0.00, 
                notes: 'Recent issue' 
            },
            { 
                id: 5, 
                transactionId: 'TXN005', 
                memberId: 1, 
                bookId: 7, 
                issueDate: formatDate(new Date(today.getTime() - 8 * 24 * 60 * 60 * 1000)), 
                dueDate: formatDate(new Date(today.getTime() + 6 * 24 * 60 * 60 * 1000)), 
                returnDate: null, 
                status: 'issued', 
                fineAmount: 0.00, 
                notes: 'Popular book' 
            }
        ];
    }

    // Event Listeners
    setupEventListeners() {
        // Sidebar navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.currentTarget.getAttribute('data-page');
                this.showPage(page);
            });
        });

        // Sidebar toggle
        document.getElementById('sidebarToggle').addEventListener('click', () => {
            this.toggleSidebar();
        });

        // Global search
        document.getElementById('globalSearch').addEventListener('input', (e) => {
            this.handleGlobalSearch(e.target.value);
        });

        // Form submissions
        document.getElementById('addBookForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addBook(new FormData(e.target));
        });

        document.getElementById('addMemberForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addMember(new FormData(e.target));
        });

        document.getElementById('issueBookForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.issueBook(new FormData(e.target));
        });

        document.getElementById('returnBookForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.returnBook(new FormData(e.target));
        });

        // Search and filter inputs
        this.setupSearchAndFilters();

        // Modal close events
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });

        // Return book transaction selection
        document.getElementById('returnTransactionSelect').addEventListener('change', (e) => {
            this.handleReturnTransactionSelection(e.target.value);
        });
    }

    setupSearchAndFilters() {
        // Book search and filters
        document.getElementById('bookSearch').addEventListener('input', (e) => {
            this.currentFilters.books = { ...this.currentFilters.books, search: e.target.value };
            this.filterAndDisplayBooks();
        });

        document.getElementById('categoryFilter').addEventListener('change', (e) => {
            this.currentFilters.books = { ...this.currentFilters.books, category: e.target.value };
            this.filterAndDisplayBooks();
        });

        document.getElementById('availabilityFilter').addEventListener('change', (e) => {
            this.currentFilters.books = { ...this.currentFilters.books, availability: e.target.value };
            this.filterAndDisplayBooks();
        });

        // Member search and filters
        document.getElementById('memberSearch').addEventListener('input', (e) => {
            this.currentFilters.members = { ...this.currentFilters.members, search: e.target.value };
            this.filterAndDisplayMembers();
        });

        document.getElementById('membershipTypeFilter').addEventListener('change', (e) => {
            this.currentFilters.members = { ...this.currentFilters.members, membershipType: e.target.value };
            this.filterAndDisplayMembers();
        });

        document.getElementById('memberStatusFilter').addEventListener('change', (e) => {
            this.currentFilters.members = { ...this.currentFilters.members, status: e.target.value };
            this.filterAndDisplayMembers();
        });

        // Transaction search and filters
        document.getElementById('transactionSearch').addEventListener('input', (e) => {
            this.currentFilters.transactions = { ...this.currentFilters.transactions, search: e.target.value };
            this.filterAndDisplayTransactions();
        });

        document.getElementById('transactionStatusFilter').addEventListener('change', (e) => {
            this.currentFilters.transactions = { ...this.currentFilters.transactions, status: e.target.value };
            this.filterAndDisplayTransactions();
        });

        document.getElementById('transactionDateFilter').addEventListener('change', (e) => {
            this.currentFilters.transactions = { ...this.currentFilters.transactions, date: e.target.value };
            this.filterAndDisplayTransactions();
        });
    }

    // Navigation
    showPage(page) {
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-page="${page}"]`).classList.add('active');

        // Update page content
        document.querySelectorAll('.page-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${page}-page`).classList.add('active');

        this.currentPage = page;

        // Load page-specific data
        switch (page) {
            case 'dashboard':
                this.updateDashboardStats();
                this.updateRecentActivities();
                this.setupCharts();
                break;
            case 'books':
                this.displayBooks();
                break;
            case 'members':
                this.displayMembers();
                break;
            case 'transactions':
                this.displayTransactions();
                break;
            case 'reports':
                this.setupReportCharts();
                this.displayOverdueBooks();
                break;
            case 'settings':
                this.loadSettings();
                break;
        }
    }

    toggleSidebar() {
        document.getElementById('sidebar').classList.toggle('active');
    }

    initializePage() {
        this.showPage('dashboard');
    }

    // Utility Functions
    generateId(array) {
        return array.length > 0 ? Math.max(...array.map(item => item.id)) + 1 : 1;
    }

    generateTransactionId() {
        const count = this.transactions.length + 1;
        return `TXN${count.toString().padStart(3, '0')}`;
    }

    generateMemberId() {
        const count = this.members.length + 1;
        return `MEM${count.toString().padStart(3, '0')}`;
    }

    formatDate(date) {
        if (typeof date === 'string') {
            date = new Date(date);
        }
        return date.toLocaleDateString();
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    }

    calculateDueDate(issueDate, days = this.settings.loanPeriodDays) {
        const date = new Date(issueDate);
        date.setDate(date.getDate() + days);
        return date.toISOString().split('T')[0];
    }

    calculateFine(dueDate, returnDate = new Date()) {
        const due = new Date(dueDate);
        const returned = new Date(returnDate);

        if (returned <= due) return 0;

        const overdueDays = Math.ceil((returned - due) / (1000 * 60 * 60 * 24));
        return Math.min(overdueDays * this.settings.finePerDay, this.settings.maxFineAmount);
    }

    isOverdue(dueDate) {
        return new Date() > new Date(dueDate);
    }

    // Dropdown Population
    populateDropdowns() {
        // Book categories
        const categorySelects = document.querySelectorAll('#bookCategorySelect, #categoryFilter');
        categorySelects.forEach(select => {
            // Clear existing options except "All Categories" for filter
            if (select.id === 'categoryFilter') {
                select.innerHTML = '<option value="">All Categories</option>';
            } else {
                select.innerHTML = '<option value="">Select Category</option>';
            }

            this.categories.forEach(category => {
                const option = document.createElement('option');
                option.value = category;
                option.textContent = category;
                select.appendChild(option);
            });
        });

        // Membership types
        const membershipSelects = document.querySelectorAll('#membershipTypeSelect, #membershipTypeFilter');
        membershipSelects.forEach(select => {
            // Clear existing options
            if (select.id === 'membershipTypeFilter') {
                select.innerHTML = '<option value="">All Membership Types</option>';
            } else {
                select.innerHTML = '<option value="">Select Type</option>';
            }

            this.membershipTypes.forEach(type => {
                const option = document.createElement('option');
                option.value = type;
                option.textContent = type;
                select.appendChild(option);
            });
        });

        // Members for issue book
        this.populateMemberSelect();
        // Books for issue book
        this.populateAvailableBookSelect();
        // Transactions for return book
        this.populateReturnTransactionSelect();
    }

    populateMemberSelect() {
        const select = document.getElementById('issueMemberSelect');
        select.innerHTML = '<option value="">Choose a member...</option>';

        this.members.filter(member => member.isActive).forEach(member => {
            const option = document.createElement('option');
            option.value = member.id;
            option.textContent = `${member.firstName} ${member.lastName} (${member.memberId})`;
            select.appendChild(option);
        });
    }

    populateAvailableBookSelect() {
        const select = document.getElementById('issueBookSelect');
        select.innerHTML = '<option value="">Choose a book...</option>';

        this.books.filter(book => book.availableCopies > 0).forEach(book => {
            const option = document.createElement('option');
            option.value = book.id;
            option.textContent = `${book.title} by ${book.author} (Available: ${book.availableCopies})`;
            select.appendChild(option);
        });
    }

    populateReturnTransactionSelect() {
        const select = document.getElementById('returnTransactionSelect');
        select.innerHTML = '<option value="">Choose a transaction...</option>';

        const issuedTransactions = this.transactions.filter(t => t.status === 'issued' || t.status === 'overdue');

        issuedTransactions.forEach(transaction => {
            const book = this.books.find(b => b.id === transaction.bookId);
            const member = this.members.find(m => m.id === transaction.memberId);

            if (book && member) {
                const option = document.createElement('option');
                option.value = transaction.id;
                option.textContent = `${book.title} - ${member.firstName} ${member.lastName} (Due: ${this.formatDate(transaction.dueDate)})`;
                select.appendChild(option);
            }
        });
    }
    // Dashboard Functions
    updateDashboardStats() {
        const totalBooks = this.books.length;
        const totalMembers = this.members.length;
        const issuedBooks = this.transactions.filter(t => t.status === 'issued' || t.status === 'overdue').length;
        const availableBooks = this.books.reduce((sum, book) => sum + book.availableCopies, 0);
        const overdueBooks = this.transactions.filter(t => t.status === 'overdue' || (t.status === 'issued' && this.isOverdue(t.dueDate))).length;

        document.querySelector('#totalBooksCard .stat-number').textContent = totalBooks;
        document.querySelector('#issuedBooksCard .stat-number').textContent = issuedBooks;
        document.querySelector('#availableBooksCard .stat-number').textContent = availableBooks;
        document.querySelector('#totalMembersCard .stat-number').textContent = totalMembers;
        document.querySelector('#overdueBooksCard .stat-number').textContent = overdueBooks;
    }

    updateRecentActivities() {
        const recentContainer = document.getElementById('recentActivities');
        const recentTransactions = this.transactions
            .sort((a, b) => new Date(b.issueDate) - new Date(a.issueDate))
            .slice(0, 10);

        if (recentTransactions.length === 0) {
            recentContainer.innerHTML = '<p class="no-data">No recent activities</p>';
            return;
        }

        recentContainer.innerHTML = recentTransactions.map(transaction => {
            const book = this.books.find(b => b.id === transaction.bookId);
            const member = this.members.find(m => m.id === transaction.memberId);

            if (!book || !member) return '';

            const iconClass = transaction.status === 'issued' ? 'issue' : 
                             transaction.status === 'returned' ? 'return' : 'overdue';
            const icon = transaction.status === 'issued' ? 'fa-arrow-up' : 
                        transaction.status === 'returned' ? 'fa-arrow-down' : 'fa-exclamation';

            return `
                <div class="activity-item">
                    <div class="activity-icon ${iconClass}">
                        <i class="fas ${icon}"></i>
                    </div>
                    <div class="activity-content">
                        <div class="activity-title">${book.title}</div>
                        <div class="activity-subtitle">${transaction.status === 'issued' ? 'Issued to' : 'Returned by'} ${member.firstName} ${member.lastName}</div>
                    </div>
                    <div class="activity-time">${this.formatDate(transaction.issueDate)}</div>
                </div>
            `;
        }).join('');
    }

    // Books Management
    displayBooks() {
        this.filterAndDisplayBooks();
    }

    filterAndDisplayBooks() {
        let filteredBooks = [...this.books];
        const filters = this.currentFilters.books || {};

        // Apply search filter
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            filteredBooks = filteredBooks.filter(book => 
                book.title.toLowerCase().includes(searchTerm) ||
                book.author.toLowerCase().includes(searchTerm) ||
                book.isbn.toLowerCase().includes(searchTerm) ||
                book.category.toLowerCase().includes(searchTerm)
            );
        }

        // Apply category filter
        if (filters.category) {
            filteredBooks = filteredBooks.filter(book => book.category === filters.category);
        }

        // Apply availability filter
        if (filters.availability) {
            if (filters.availability === 'available') {
                filteredBooks = filteredBooks.filter(book => book.availableCopies > 0);
            } else if (filters.availability === 'issued') {
                filteredBooks = filteredBooks.filter(book => book.availableCopies < book.totalCopies);
            }
        }

        this.displayBooksTable(filteredBooks);
    }

    displayBooksTable(books) {
        const tbody = document.getElementById('booksTableBody');

        if (books.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" class="no-data">No books found</td></tr>';
            return;
        }

        tbody.innerHTML = books.map(book => {
            const status = book.availableCopies > 0 ? 'Available' : 'Out of Stock';
            const statusClass = book.availableCopies > 0 ? 'status-available' : 'status-issued';

            return `
                <tr>
                    <td>${book.title}</td>
                    <td>${book.author}</td>
                    <td>${book.isbn}</td>
                    <td>${book.category}</td>
                    <td>${book.totalCopies}</td>
                    <td>${book.availableCopies}</td>
                    <td><span class="status-badge ${statusClass}">${status}</span></td>
                    <td>
                        <button class="action-btn view" onclick="app.viewBookDetails(${book.id})" title="View Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="action-btn edit" onclick="app.editBook(${book.id})" title="Edit Book">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" onclick="app.deleteBook(${book.id})" title="Delete Book">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    // Members Management
    displayMembers() {
        this.filterAndDisplayMembers();
    }

    filterAndDisplayMembers() {
        let filteredMembers = [...this.members];
        const filters = this.currentFilters.members || {};

        // Apply search filter
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            filteredMembers = filteredMembers.filter(member => 
                member.firstName.toLowerCase().includes(searchTerm) ||
                member.lastName.toLowerCase().includes(searchTerm) ||
                member.email.toLowerCase().includes(searchTerm) ||
                member.memberId.toLowerCase().includes(searchTerm)
            );
        }

        // Apply membership type filter
        if (filters.membershipType) {
            filteredMembers = filteredMembers.filter(member => member.membershipType === filters.membershipType);
        }

        // Apply status filter
        if (filters.status) {
            const isActive = filters.status === 'active';
            filteredMembers = filteredMembers.filter(member => member.isActive === isActive);
        }

        this.displayMembersTable(filteredMembers);
    }

    displayMembersTable(members) {
        const tbody = document.getElementById('membersTableBody');

        if (members.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" class="no-data">No members found</td></tr>';
            return;
        }

        tbody.innerHTML = members.map(member => {
            const status = member.isActive ? 'Active' : 'Inactive';
            const statusClass = member.isActive ? 'status-active' : 'status-inactive';

            return `
                <tr>
                    <td>${member.memberId}</td>
                    <td>${member.firstName} ${member.lastName}</td>
                    <td>${member.email}</td>
                    <td>${member.phone || 'N/A'}</td>
                    <td>${member.membershipType}</td>
                    <td>${this.formatDate(member.membershipDate)}</td>
                    <td><span class="status-badge ${statusClass}">${status}</span></td>
                    <td>
                        <button class="action-btn view" onclick="app.viewMemberDetails(${member.id})" title="View Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="action-btn edit" onclick="app.editMember(${member.id})" title="Edit Member">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="action-btn delete" onclick="app.deleteMember(${member.id})" title="Delete Member">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    // Transactions Management
    displayTransactions() {
        this.filterAndDisplayTransactions();
    }

    filterAndDisplayTransactions() {
        let filteredTransactions = [...this.transactions];
        const filters = this.currentFilters.transactions || {};

        // Apply search filter
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            filteredTransactions = filteredTransactions.filter(transaction => {
                const book = this.books.find(b => b.id === transaction.bookId);
                const member = this.members.find(m => m.id === transaction.memberId);

                return (book && book.title.toLowerCase().includes(searchTerm)) ||
                       (member && (member.firstName.toLowerCase().includes(searchTerm) || 
                                 member.lastName.toLowerCase().includes(searchTerm))) ||
                       transaction.transactionId.toLowerCase().includes(searchTerm);
            });
        }

        // Apply status filter
        if (filters.status) {
            if (filters.status === 'overdue') {
                filteredTransactions = filteredTransactions.filter(t => 
                    t.status === 'overdue' || (t.status === 'issued' && this.isOverdue(t.dueDate))
                );
            } else {
                filteredTransactions = filteredTransactions.filter(t => t.status === filters.status);
            }
        }

        // Apply date filter
        if (filters.date) {
            filteredTransactions = filteredTransactions.filter(t => t.issueDate === filters.date);
        }

        this.displayTransactionsTable(filteredTransactions);
    }

    displayTransactionsTable(transactions) {
        const tbody = document.getElementById('transactionsTableBody');

        if (transactions.length === 0) {
            tbody.innerHTML = '<tr><td colspan="9" class="no-data">No transactions found</td></tr>';
            return;
        }

        tbody.innerHTML = transactions.map(transaction => {
            const book = this.books.find(b => b.id === transaction.bookId);
            const member = this.members.find(m => m.id === transaction.memberId);

            if (!book || !member) return '';

            // Update transaction status if overdue
            let status = transaction.status;
            let fine = transaction.fineAmount;

            if (status === 'issued' && this.isOverdue(transaction.dueDate)) {
                status = 'overdue';
                fine = this.calculateFine(transaction.dueDate);
            }

            const statusClass = status === 'issued' ? 'status-issued' : 
                              status === 'returned' ? 'status-returned' : 'status-overdue';

            return `
                <tr>
                    <td>${transaction.transactionId}</td>
                    <td>${member.firstName} ${member.lastName}</td>
                    <td>${book.title}</td>
                    <td>${this.formatDate(transaction.issueDate)}</td>
                    <td>${this.formatDate(transaction.dueDate)}</td>
                    <td>${transaction.returnDate ? this.formatDate(transaction.returnDate) : 'Not Returned'}</td>
                    <td>${this.formatCurrency(fine)}</td>
                    <td><span class="status-badge ${statusClass}">${status.charAt(0).toUpperCase() + status.slice(1)}</span></td>
                    <td>
                        <button class="action-btn view" onclick="app.viewTransactionDetails(${transaction.id})" title="View Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        ${status !== 'returned' ? `
                            <button class="action-btn edit" onclick="app.quickReturnBook(${transaction.id})" title="Return Book">
                                <i class="fas fa-undo"></i>
                            </button>
                        ` : ''}
                    </td>
                </tr>
            `;
        }).join('');
    }

    // CRUD Operations - Books
    addBook(formData) {
        const bookData = {
            id: this.generateId(this.books),
            isbn: formData.get('isbn'),
            title: formData.get('title'),
            author: formData.get('author'),
            publisher: formData.get('publisher') || '',
            category: formData.get('category'),
            publicationYear: parseInt(formData.get('publicationYear')) || null,
            totalCopies: parseInt(formData.get('totalCopies')) || 1,
            availableCopies: parseInt(formData.get('totalCopies')) || 1,
            description: formData.get('description') || '',
            location: formData.get('location') || '',
            addedDate: new Date().toISOString().split('T')[0]
        };

        // Validation
        if (this.books.some(book => book.isbn === bookData.isbn)) {
            this.showToast('Book with this ISBN already exists!', 'error');
            return;
        }

        this.books.push(bookData);
        this.saveData();
        this.closeModal('addBookModal');
        this.showToast('Book added successfully!', 'success');

        if (this.currentPage === 'books') {
            this.displayBooks();
        }

        this.updateDashboardStats();
        this.populateAvailableBookSelect();

        // Reset form
        document.getElementById('addBookForm').reset();
    }

    editBook(bookId) {
        const book = this.books.find(b => b.id === bookId);
        if (!book) return;

        // Pre-fill form with book data
        const form = document.getElementById('addBookForm');
        form.elements.isbn.value = book.isbn;
        form.elements.title.value = book.title;
        form.elements.author.value = book.author;
        form.elements.publisher.value = book.publisher || '';
        form.elements.category.value = book.category;
        form.elements.publicationYear.value = book.publicationYear || '';
        form.elements.totalCopies.value = book.totalCopies;
        form.elements.location.value = book.location || '';
        form.elements.description.value = book.description || '';

        // Change modal title and button
        document.querySelector('#addBookModal .modal-header h3').textContent = 'Edit Book';
        document.querySelector('#addBookModal .modal-footer .btn-primary').textContent = 'Update Book';

        // Store book ID for update
        form.dataset.editId = bookId;

        this.showModal('addBookModal');
    }

    updateBook(bookId, formData) {
        const bookIndex = this.books.findIndex(b => b.id === bookId);
        if (bookIndex === -1) return;

        const currentBook = this.books[bookIndex];
        const copiesDiff = parseInt(formData.get('totalCopies')) - currentBook.totalCopies;

        this.books[bookIndex] = {
            ...currentBook,
            isbn: formData.get('isbn'),
            title: formData.get('title'),
            author: formData.get('author'),
            publisher: formData.get('publisher') || '',
            category: formData.get('category'),
            publicationYear: parseInt(formData.get('publicationYear')) || null,
            totalCopies: parseInt(formData.get('totalCopies')),
            availableCopies: currentBook.availableCopies + copiesDiff,
            description: formData.get('description') || '',
            location: formData.get('location') || ''
        };

        this.saveData();
        this.showToast('Book updated successfully!', 'success');
        this.displayBooks();
        this.updateDashboardStats();
    }

    deleteBook(bookId) {
        const book = this.books.find(b => b.id === bookId);
        if (!book) return;

        // Check if book has active transactions
        const activeTransactions = this.transactions.filter(t => 
            t.bookId === bookId && (t.status === 'issued' || t.status === 'overdue')
        );

        if (activeTransactions.length > 0) {
            this.showToast('Cannot delete book with active transactions!', 'error');
            return;
        }

        if (confirm(`Are you sure you want to delete "${book.title}"?`)) {
            this.books = this.books.filter(b => b.id !== bookId);
            this.saveData();
            this.showToast('Book deleted successfully!', 'success');
            this.displayBooks();
            this.updateDashboardStats();
        }
    }

    viewBookDetails(bookId) {
        const book = this.books.find(b => b.id === bookId);
        if (!book) return;

        const bookTransactions = this.transactions.filter(t => t.bookId === bookId);

        alert(`Book Details:
Title: ${book.title}
Author: ${book.author}
ISBN: ${book.isbn}
Category: ${book.category}
Publisher: ${book.publisher}
Publication Year: ${book.publicationYear}
Total Copies: ${book.totalCopies}
Available Copies: ${book.availableCopies}
Location: ${book.location}
Description: ${book.description}
Total Times Issued: ${bookTransactions.length}`);
    }

    // CRUD Operations - Members
    addMember(formData) {
        const memberData = {
            id: this.generateId(this.members),
            memberId: formData.get('memberId'),
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone') || '',
            address: formData.get('address') || '',
            dateOfBirth: formData.get('dateOfBirth') || null,
            membershipDate: new Date().toISOString().split('T')[0],
            membershipType: formData.get('membershipType'),
            isActive: true,
            fineAmount: 0.00
        };

        // Validation
        if (this.members.some(member => member.memberId === memberData.memberId)) {
            this.showToast('Member ID already exists!', 'error');
            return;
        }

        if (this.members.some(member => member.email === memberData.email)) {
            this.showToast('Email already registered!', 'error');
            return;
        }

        this.members.push(memberData);
        this.saveData();
        this.closeModal('addMemberModal');
        this.showToast('Member added successfully!', 'success');

        if (this.currentPage === 'members') {
            this.displayMembers();
        }

        this.updateDashboardStats();
        this.populateMemberSelect();

        // Reset form
        document.getElementById('addMemberForm').reset();
    }

    editMember(memberId) {
        const member = this.members.find(m => m.id === memberId);
        if (!member) return;

        // Pre-fill form with member data
        const form = document.getElementById('addMemberForm');
        form.elements.memberId.value = member.memberId;
        form.elements.firstName.value = member.firstName;
        form.elements.lastName.value = member.lastName;
        form.elements.email.value = member.email;
        form.elements.phone.value = member.phone || '';
        form.elements.address.value = member.address || '';
        form.elements.dateOfBirth.value = member.dateOfBirth || '';
        form.elements.membershipType.value = member.membershipType;

        // Change modal title and button
        document.querySelector('#addMemberModal .modal-header h3').textContent = 'Edit Member';
        document.querySelector('#addMemberModal .modal-footer .btn-primary').textContent = 'Update Member';

        // Store member ID for update
        form.dataset.editId = memberId;

        this.showModal('addMemberModal');
    }

    updateMember(memberId, formData) {
        const memberIndex = this.members.findIndex(m => m.id === memberId);
        if (memberIndex === -1) return;

        this.members[memberIndex] = {
            ...this.members[memberIndex],
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone') || '',
            address: formData.get('address') || '',
            dateOfBirth: formData.get('dateOfBirth') || null,
            membershipType: formData.get('membershipType')
        };

        this.saveData();
        this.showToast('Member updated successfully!', 'success');
        this.displayMembers();
    }

    deleteMember(memberId) {
        const member = this.members.find(m => m.id === memberId);
        if (!member) return;

        // Check if member has active transactions
        const activeTransactions = this.transactions.filter(t => 
            t.memberId === memberId && (t.status === 'issued' || t.status === 'overdue')
        );

        if (activeTransactions.length > 0) {
            this.showToast('Cannot delete member with active transactions!', 'error');
            return;
        }

        if (confirm(`Are you sure you want to delete member "${member.firstName} ${member.lastName}"?`)) {
            this.members = this.members.filter(m => m.id !== memberId);
            this.saveData();
            this.showToast('Member deleted successfully!', 'success');
            this.displayMembers();
            this.updateDashboardStats();
            this.populateMemberSelect();
        }
    }

    viewMemberDetails(memberId) {
        const member = this.members.find(m => m.id === memberId);
        if (!member) return;

        const memberTransactions = this.transactions.filter(t => t.memberId === memberId);
        const currentIssues = memberTransactions.filter(t => t.status === 'issued' || t.status === 'overdue');

        alert(`Member Details:
Name: ${member.firstName} ${member.lastName}
Member ID: ${member.memberId}
Email: ${member.email}
Phone: ${member.phone}
Membership Type: ${member.membershipType}
Member Since: ${this.formatDate(member.membershipDate)}
Current Issues: ${currentIssues.length}
Total Transactions: ${memberTransactions.length}
Outstanding Fine: ${this.formatCurrency(member.fineAmount)}`);
    }

    // Transaction Operations
    issueBook(formData) {
        const memberId = parseInt(formData.get('memberId'));
        const bookId = parseInt(formData.get('bookId'));
        const notes = formData.get('notes') || '';

        const member = this.members.find(m => m.id === memberId);
        const book = this.books.find(b => b.id === bookId);

        if (!member || !book) {
            this.showToast('Invalid member or book selection!', 'error');
            return;
        }

        // Check if book is available
        if (book.availableCopies <= 0) {
            this.showToast('Book is not available!', 'error');
            return;
        }

        // Check if member already has this book
        const existingIssue = this.transactions.find(t => 
            t.memberId === memberId && t.bookId === bookId && 
            (t.status === 'issued' || t.status === 'overdue')
        );

        if (existingIssue) {
            this.showToast('Member already has this book!', 'error');
            return;
        }

        // Check member's book limit
        const currentIssues = this.transactions.filter(t => 
            t.memberId === memberId && (t.status === 'issued' || t.status === 'overdue')
        ).length;

        if (currentIssues >= this.settings.maxBooksPerMember) {
            this.showToast(`Member has reached the maximum limit of ${this.settings.maxBooksPerMember} books!`, 'error');
            return;
        }

        const issueDate = new Date().toISOString().split('T')[0];
        const dueDate = this.calculateDueDate(issueDate);

        const transaction = {
            id: this.generateId(this.transactions),
            transactionId: this.generateTransactionId(),
            memberId,
            bookId,
            issueDate,
            dueDate,
            returnDate: null,
            status: 'issued',
            fineAmount: 0.00,
            notes
        };

        // Update book availability
        book.availableCopies--;

        this.transactions.push(transaction);
        this.saveData();
        this.closeModal('issueBookModal');
        this.showToast('Book issued successfully!', 'success');

        this.updateDashboardStats();
        this.populateAvailableBookSelect();
        this.populateReturnTransactionSelect();

        if (this.currentPage === 'transactions') {
            this.displayTransactions();
        }

        // Reset form
        document.getElementById('issueBookForm').reset();
    }

    returnBook(formData) {
        const transactionId = parseInt(formData.get('transactionId'));
        const returnDate = formData.get('returnDate') || new Date().toISOString().split('T')[0];

        const transaction = this.transactions.find(t => t.id === transactionId);
        if (!transaction) {
            this.showToast('Transaction not found!', 'error');
            return;
        }

        const book = this.books.find(b => b.id === transaction.bookId);
        const member = this.members.find(m => m.id === transaction.memberId);

        if (!book || !member) {
            this.showToast('Invalid transaction data!', 'error');
            return;
        }

        // Calculate fine
        const fine = this.calculateFine(transaction.dueDate, returnDate);

        // Update transaction
        transaction.returnDate = returnDate;
        transaction.status = 'returned';
        transaction.fineAmount = fine;

        // Update book availability
        book.availableCopies++;

        // Update member fine
        member.fineAmount += fine;

        this.saveData();
        this.closeModal('returnBookModal');
        this.showToast(`Book returned successfully! ${fine > 0 ? 'Fine: ' + this.formatCurrency(fine) : ''}`, 'success');

        this.updateDashboardStats();
        this.populateAvailableBookSelect();
        this.populateReturnTransactionSelect();

        if (this.currentPage === 'transactions') {
            this.displayTransactions();
        }

        // Reset form
        document.getElementById('returnBookForm').reset();
        document.getElementById('returnBookDetails').style.display = 'none';
    }

    quickReturnBook(transactionId) {
        if (confirm('Are you sure you want to return this book?')) {
            const formData = new FormData();
            formData.set('transactionId', transactionId);
            formData.set('returnDate', new Date().toISOString().split('T')[0]);
            this.returnBook(formData);
        }
    }

    handleReturnTransactionSelection(transactionId) {
        const details = document.getElementById('returnBookDetails');

        if (!transactionId) {
            details.style.display = 'none';
            return;
        }

        const transaction = this.transactions.find(t => t.id === parseInt(transactionId));
        if (!transaction) return;

        const book = this.books.find(b => b.id === transaction.bookId);
        const member = this.members.find(m => m.id === transaction.memberId);

        if (!book || !member) return;

        // Calculate potential fine
        const fine = this.calculateFine(transaction.dueDate);

        // Populate details
        document.getElementById('returnMemberName').value = `${member.firstName} ${member.lastName}`;
        document.getElementById('returnBookTitle').value = book.title;
        document.getElementById('returnIssueDate').value = this.formatDate(transaction.issueDate);
        document.getElementById('returnDueDate').value = this.formatDate(transaction.dueDate);
        document.getElementById('returnFineAmount').value = this.formatCurrency(fine);
        document.querySelector('[name="returnDate"]').value = new Date().toISOString().split('T')[0];

        details.style.display = 'block';
    }

    // Modal Management
    showModal(modalId) {
        document.getElementById(modalId).classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
        document.body.style.overflow = 'auto';

        // Reset modal content if it's an edit modal
        if (modalId === 'addBookModal') {
            document.querySelector('#addBookModal .modal-header h3').textContent = 'Add New Book';
            document.querySelector('#addBookModal .modal-footer .btn-primary').textContent = 'Add Book';
            document.getElementById('addBookForm').removeAttribute('data-edit-id');
            document.getElementById('addBookForm').reset();
        } else if (modalId === 'addMemberModal') {
            document.querySelector('#addMemberModal .modal-header h3').textContent = 'Add New Member';
            document.querySelector('#addMemberModal .modal-footer .btn-primary').textContent = 'Add Member';
            document.getElementById('addMemberForm').removeAttribute('data-edit-id');
            document.getElementById('addMemberForm').reset();
        }
    }

    showAddBookModal() {
        // Set today's date and due date for issue form
        const today = new Date().toISOString().split('T')[0];
        const dueDate = this.calculateDueDate(today);

        if (document.querySelector('[name="issueDate"]')) {
            document.querySelector('[name="issueDate"]').value = today;
            document.querySelector('[name="dueDate"]').value = dueDate;
        }

        this.showModal('addBookModal');
    }

    showAddMemberModal() {
        // Generate next member ID
        const nextMemberId = this.generateMemberId();
        document.querySelector('[name="memberId"]').value = nextMemberId;
        this.showModal('addMemberModal');
    }

    showIssueBookModal() {
        // Set today's date and due date
        const today = new Date().toISOString().split('T')[0];
        const dueDate = this.calculateDueDate(today);

        document.querySelector('[name="issueDate"]').value = today;
        document.querySelector('[name="dueDate"]').value = dueDate;

        this.showModal('issueBookModal');
    }

    showReturnBookModal() {
        this.showModal('returnBookModal');
    }

    // Search Functions
    handleGlobalSearch(searchTerm) {
        if (!searchTerm) return;

        // Search across books and members
        const bookResults = this.books.filter(book => 
            book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
            book.isbn.includes(searchTerm)
        );

        const memberResults = this.members.filter(member => 
            member.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            member.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            member.memberId.toLowerCase().includes(searchTerm.toLowerCase())
        );

        // Show search results (simplified - could be enhanced with a dropdown)
        if (bookResults.length > 0 || memberResults.length > 0) {
            console.log('Search Results:', { books: bookResults, members: memberResults });
        }
    }

    // Sorting Functions
    sortBooks(field) {
        const currentOrder = this.sortOrder.books || {};
        const direction = currentOrder.field === field && currentOrder.direction === 'asc' ? 'desc' : 'asc';

        this.sortOrder.books = { field, direction };

        this.books.sort((a, b) => {
            let aVal = a[field];
            let bVal = b[field];

            // Handle different data types
            if (typeof aVal === 'string') {
                aVal = aVal.toLowerCase();
                bVal = bVal.toLowerCase();
            }

            if (direction === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });

        this.displayBooks();
    }

    sortMembers(field) {
        const currentOrder = this.sortOrder.members || {};
        const direction = currentOrder.field === field && currentOrder.direction === 'asc' ? 'desc' : 'asc';

        this.sortOrder.members = { field, direction };

        this.members.sort((a, b) => {
            let aVal = a[field];
            let bVal = b[field];

            if (typeof aVal === 'string') {
                aVal = aVal.toLowerCase();
                bVal = bVal.toLowerCase();
            }

            if (direction === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });

        this.displayMembers();
    }

    sortTransactions(field) {
        const currentOrder = this.sortOrder.transactions || {};
        const direction = currentOrder.field === field && currentOrder.direction === 'asc' ? 'desc' : 'asc';

        this.sortOrder.transactions = { field, direction };

        this.transactions.sort((a, b) => {
            let aVal, bVal;

            // Handle special fields
            if (field === 'memberName') {
                const memberA = this.members.find(m => m.id === a.memberId);
                const memberB = this.members.find(m => m.id === b.memberId);
                aVal = memberA ? `${memberA.firstName} ${memberA.lastName}`.toLowerCase() : '';
                bVal = memberB ? `${memberB.firstName} ${memberB.lastName}`.toLowerCase() : '';
            } else if (field === 'bookTitle') {
                const bookA = this.books.find(b => b.id === a.bookId);
                const bookB = this.books.find(b => b.id === b.bookId);
                aVal = bookA ? bookA.title.toLowerCase() : '';
                bVal = bookB ? bookB.title.toLowerCase() : '';
            } else {
                aVal = a[field];
                bVal = b[field];
            }

            if (typeof aVal === 'string' && typeof bVal === 'string') {
                aVal = aVal.toLowerCase();
                bVal = bVal.toLowerCase();
            }

            if (direction === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });

        this.displayTransactions();
    }
    // Charts and Analytics
    setupCharts() {
        this.setupPopularBooksChart();
        this.setupMonthlyStatsChart();
    }

    setupPopularBooksChart() {
        const ctx = document.getElementById('popularBooksChart');
        if (!ctx) return;

        // Calculate book popularity
        const bookStats = this.books.map(book => {
            const transactionCount = this.transactions.filter(t => t.bookId === book.id).length;
            return { title: book.title, count: transactionCount };
        }).sort((a, b) => b.count - a.count).slice(0, 6);

        if (this.charts.popularBooks) {
            this.charts.popularBooks.destroy();
        }

        this.charts.popularBooks = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: bookStats.map(book => book.title.length > 20 ? book.title.substring(0, 20) + '...' : book.title),
                datasets: [{
                    label: 'Times Borrowed',
                    data: bookStats.map(book => book.count),
                    backgroundColor: 'rgba(37, 99, 235, 0.8)',
                    borderColor: 'rgba(37, 99, 235, 1)',
                    borderWidth: 1,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    title: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { stepSize: 1 }
                    },
                    x: {
                        ticks: { maxRotation: 45 }
                    }
                }
            }
        });
    }

    setupMonthlyStatsChart() {
        const ctx = document.getElementById('monthlyStatsChart');
        if (!ctx) return;

        // Generate monthly data for the last 6 months
        const monthlyData = [];
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const currentMonth = new Date().getMonth();

        for (let i = 5; i >= 0; i--) {
            const monthIndex = (currentMonth - i + 12) % 12;
            const monthTransactions = this.transactions.filter(t => {
                const transactionMonth = new Date(t.issueDate).getMonth();
                return transactionMonth === monthIndex;
            }).length;

            monthlyData.push({
                month: months[monthIndex],
                issues: monthTransactions
            });
        }

        if (this.charts.monthlyStats) {
            this.charts.monthlyStats.destroy();
        }

        this.charts.monthlyStats = new Chart(ctx, {
            type: 'line',
            data: {
                labels: monthlyData.map(d => d.month),
                datasets: [{
                    label: 'Books Issued',
                    data: monthlyData.map(d => d.issues),
                    borderColor: 'rgba(37, 99, 235, 1)',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { stepSize: 1 }
                    }
                }
            }
        });
    }

    setupReportCharts() {
        this.setupPopularBooksReportChart();
        this.setupMemberActivityChart();
        this.setupMonthlyReportChart();
    }

    setupPopularBooksReportChart() {
        const ctx = document.getElementById('popularBooksReportChart');
        if (!ctx) return;

        // Get top 8 popular books
        const bookStats = this.books.map(book => {
            const transactionCount = this.transactions.filter(t => t.bookId === book.id).length;
            return { title: book.title, count: transactionCount };
        }).sort((a, b) => b.count - a.count).slice(0, 8);

        if (this.charts.popularBooksReport) {
            this.charts.popularBooksReport.destroy();
        }

        this.charts.popularBooksReport = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: bookStats.map(book => book.title.length > 15 ? book.title.substring(0, 15) + '...' : book.title),
                datasets: [{
                    data: bookStats.map(book => book.count),
                    backgroundColor: [
                        '#2563EB', '#60A5FA', '#3B82F6', '#1E40AF',
                        '#DBEAFE', '#93C5FD', '#1D4ED8', '#2563EB'
                    ],
                    borderWidth: 2,
                    borderColor: '#FFFFFF'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { usePointStyle: true }
                    }
                }
            }
        });
    }

    setupMemberActivityChart() {
        const ctx = document.getElementById('memberActivityChart');
        if (!ctx) return;

        // Calculate member activity
        const memberActivity = this.membershipTypes.map(type => {
            const count = this.members.filter(m => m.membershipType === type).length;
            return { type, count };
        });

        if (this.charts.memberActivity) {
            this.charts.memberActivity.destroy();
        }

        this.charts.memberActivity = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: memberActivity.map(m => m.type),
                datasets: [{
                    label: 'Members',
                    data: memberActivity.map(m => m.count),
                    backgroundColor: 'rgba(96, 165, 250, 0.8)',
                    borderColor: 'rgba(96, 165, 250, 1)',
                    borderWidth: 1,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { stepSize: 1 }
                    }
                }
            }
        });
    }

    setupMonthlyReportChart() {
        const ctx = document.getElementById('monthlyReportChart');
        if (!ctx) return;

        // Generate monthly data
        const monthlyData = [];
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const currentMonth = new Date().getMonth();

        for (let i = 11; i >= 0; i--) {
            const monthIndex = (currentMonth - i + 12) % 12;
            const issues = this.transactions.filter(t => {
                const transactionMonth = new Date(t.issueDate).getMonth();
                return transactionMonth === monthIndex;
            }).length;

            const returns = this.transactions.filter(t => {
                const returnDate = t.returnDate;
                if (!returnDate) return false;
                const returnMonth = new Date(returnDate).getMonth();
                return returnMonth === monthIndex;
            }).length;

            monthlyData.push({
                month: months[monthIndex],
                issues,
                returns
            });
        }

        if (this.charts.monthlyReport) {
            this.charts.monthlyReport.destroy();
        }

        this.charts.monthlyReport = new Chart(ctx, {
            type: 'line',
            data: {
                labels: monthlyData.map(d => d.month),
                datasets: [
                    {
                        label: 'Books Issued',
                        data: monthlyData.map(d => d.issues),
                        borderColor: 'rgba(37, 99, 235, 1)',
                        backgroundColor: 'rgba(37, 99, 235, 0.1)',
                        tension: 0.4
                    },
                    {
                        label: 'Books Returned',
                        data: monthlyData.map(d => d.returns),
                        borderColor: 'rgba(16, 185, 129, 1)',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { stepSize: 1 }
                    }
                }
            }
        });
    }

    // Reports
    displayOverdueBooks() {
        const overdueContainer = document.getElementById('overdueBooksList');
        const overdueTransactions = this.transactions.filter(t => 
            (t.status === 'issued' || t.status === 'overdue') && this.isOverdue(t.dueDate)
        );

        if (overdueTransactions.length === 0) {
            overdueContainer.innerHTML = '<p class="no-data">No overdue books</p>';
            return;
        }

        overdueContainer.innerHTML = overdueTransactions.map(transaction => {
            const book = this.books.find(b => b.id === transaction.bookId);
            const member = this.members.find(m => m.id === transaction.memberId);

            if (!book || !member) return '';

            const overdueDays = Math.ceil((new Date() - new Date(transaction.dueDate)) / (1000 * 60 * 60 * 24));

            return `
                <div class="overdue-item">
                    <div>
                        <div class="overdue-book">${book.title}</div>
                        <div class="overdue-member">${member.firstName} ${member.lastName}</div>
                    </div>
                    <div class="overdue-days">${overdueDays} days</div>
                </div>
            `;
        }).join('');
    }

    // Settings Management
    loadSettings() {
        document.getElementById('libraryName').value = this.libraryInfo.name;
        document.getElementById('libraryAddress').value = this.libraryInfo.address;
        document.getElementById('libraryPhone').value = this.libraryInfo.phone;
        document.getElementById('libraryEmail').value = this.libraryInfo.email;

        document.getElementById('loanPeriodDays').value = this.settings.loanPeriodDays;
        document.getElementById('renewalPeriodDays').value = this.settings.renewalPeriodDays;
        document.getElementById('maxBooksPerMember').value = this.settings.maxBooksPerMember;
        document.getElementById('finePerDay').value = this.settings.finePerDay;
        document.getElementById('maxFineAmount').value = this.settings.maxFineAmount;
    }

    saveSettings() {
        this.libraryInfo.name = document.getElementById('libraryName').value;
        this.libraryInfo.address = document.getElementById('libraryAddress').value;
        this.libraryInfo.phone = document.getElementById('libraryPhone').value;
        this.libraryInfo.email = document.getElementById('libraryEmail').value;

        this.settings.loanPeriodDays = parseInt(document.getElementById('loanPeriodDays').value);
        this.settings.renewalPeriodDays = parseInt(document.getElementById('renewalPeriodDays').value);
        this.settings.maxBooksPerMember = parseInt(document.getElementById('maxBooksPerMember').value);
        this.settings.finePerDay = parseFloat(document.getElementById('finePerDay').value);
        this.settings.maxFineAmount = parseFloat(document.getElementById('maxFineAmount').value);

        this.saveData();
        this.showToast('Settings saved successfully!', 'success');

        // Update header with new library name
        document.querySelector('.header-logo span').textContent = this.libraryInfo.name;
    }

    resetSettings() {
        if (confirm('Are you sure you want to reset all settings to default values?')) {
            this.settings = {
                loanPeriodDays: 14,
                renewalPeriodDays: 7,
                maxBooksPerMember: 5,
                finePerDay: 1.00,
                maxFineAmount: 50.00,
                reservationPeriodDays: 3
            };

            this.libraryInfo = {
                name: 'Kavya Libs',
                address: '123 Knowledge Street, Learning City, LC 12345',
                phone: '+1 (555) 123-4567',
                email: 'info@kavyalibs.com',
                website: 'www.kavyalibs.com',
                establishedYear: 2020
            };

            this.loadSettings();
            this.saveData();
            this.showToast('Settings reset to default values!', 'info');
        }
    }

    // Data Import/Export
    backupData() {
        const backup = {
            books: this.books,
            members: this.members,
            transactions: this.transactions,
            settings: this.settings,
            libraryInfo: this.libraryInfo,
            exportDate: new Date().toISOString(),
            version: '1.0.0'
        };

        const dataStr = JSON.stringify(backup, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });

        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `kavya-libs-backup-${new Date().toISOString().split('T')[0]}.json`;
        link.click();

        this.showToast('Data backup downloaded successfully!', 'success');
    }

    restoreData(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const backup = JSON.parse(e.target.result);

                if (confirm('Are you sure you want to restore data? This will overwrite all current data!')) {
                    this.books = backup.books || [];
                    this.members = backup.members || [];
                    this.transactions = backup.transactions || [];
                    this.settings = backup.settings || this.settings;
                    this.libraryInfo = backup.libraryInfo || this.libraryInfo;

                    this.saveData();
                    this.showToast('Data restored successfully!', 'success');

                    // Refresh current page
                    this.showPage(this.currentPage);
                    this.updateDashboardStats();
                }
            } catch (error) {
                this.showToast('Invalid backup file!', 'error');
            }
        };
        reader.readAsText(file);
    }

    clearAllData() {
        if (confirm('Are you sure you want to clear all data? This action cannot be undone!')) {
            if (confirm('This will delete all books, members, and transactions. Are you absolutely sure?')) {
                this.books = [];
                this.members = [];
                this.transactions = [];

                localStorage.removeItem('library_books');
                localStorage.removeItem('library_members');
                localStorage.removeItem('library_transactions');

                this.showToast('All data cleared successfully!', 'info');

                // Refresh current page
                this.showPage(this.currentPage);
                this.updateDashboardStats();
                this.populateDropdowns();
            }
        }
    }

    // Export Functions
    exportBooks() {
        const csvContent = this.convertToCSV(this.books, [
            'id', 'isbn', 'title', 'author', 'category', 'publisher',
            'publicationYear', 'totalCopies', 'availableCopies', 'location', 'addedDate'
        ]);
        this.downloadCSV(csvContent, 'kavya-libs-books.csv');
    }

    exportMembers() {
        const csvContent = this.convertToCSV(this.members, [
            'id', 'memberId', 'firstName', 'lastName', 'email', 'phone',
            'membershipType', 'membershipDate', 'isActive', 'fineAmount'
        ]);
        this.downloadCSV(csvContent, 'kavya-libs-members.csv');
    }

    exportReport() {
        const reportData = this.transactions.map(transaction => {
            const book = this.books.find(b => b.id === transaction.bookId);
            const member = this.members.find(m => m.id === transaction.memberId);

            return {
                transactionId: transaction.transactionId,
                memberName: member ? `${member.firstName} ${member.lastName}` : 'Unknown',
                memberId: member ? member.memberId : 'Unknown',
                bookTitle: book ? book.title : 'Unknown',
                bookAuthor: book ? book.author : 'Unknown',
                issueDate: transaction.issueDate,
                dueDate: transaction.dueDate,
                returnDate: transaction.returnDate || 'Not Returned',
                status: transaction.status,
                fineAmount: transaction.fineAmount
            };
        });

        const csvContent = this.convertToCSV(reportData, [
            'transactionId', 'memberName', 'memberId', 'bookTitle', 'bookAuthor',
            'issueDate', 'dueDate', 'returnDate', 'status', 'fineAmount'
        ]);
        this.downloadCSV(csvContent, 'kavya-libs-transactions-report.csv');
    }

    convertToCSV(data, headers) {
        const csvRows = [];

        // Add headers
        csvRows.push(headers.map(header => `"${header}"`).join(','));

        // Add data rows
        data.forEach(item => {
            const row = headers.map(header => {
                const value = item[header] || '';
                return `"${value.toString().replace(/"/g, '""')}"`;
            });
            csvRows.push(row.join(','));
        });

        return csvRows.join('\n');
    }

    downloadCSV(csvContent, filename) {
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        link.click();

        this.showToast(`${filename} downloaded successfully!`, 'success');
    }

    generateReport() {
        this.showToast('PDF generation would require a backend service. Use Export CSV instead.', 'info');
    }

    // Toast Notifications
    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const messageElement = document.getElementById('toastMessage');

        messageElement.textContent = message;
        toast.className = `toast ${type}`;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }

    closeToast() {
        document.getElementById('toast').classList.remove('show');
    }

    // Loading Overlay
    showLoading() {
        document.getElementById('loadingOverlay').classList.add('active');
    }

    hideLoading() {
        document.getElementById('loadingOverlay').classList.remove('active');
    }

    // Additional View Functions
    viewTransactionDetails(transactionId) {
        const transaction = this.transactions.find(t => t.id === transactionId);
        if (!transaction) return;

        const book = this.books.find(b => b.id === transaction.bookId);
        const member = this.members.find(m => m.id === transaction.memberId);

        if (!book || !member) return;

        alert(`Transaction Details:
Transaction ID: ${transaction.transactionId}
Member: ${member.firstName} ${member.lastName} (${member.memberId})
Book: ${book.title} by ${book.author}
Issue Date: ${this.formatDate(transaction.issueDate)}
Due Date: ${this.formatDate(transaction.dueDate)}
Return Date: ${transaction.returnDate ? this.formatDate(transaction.returnDate) : 'Not Returned'}
Status: ${transaction.status}
Fine Amount: ${this.formatCurrency(transaction.fineAmount)}
Notes: ${transaction.notes || 'None'}`);
    }

    // Form submission handler modifications
    handleFormSubmission() {
        // Override form submissions to handle edit vs add
        document.getElementById('addBookForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const editId = e.target.dataset.editId;

            if (editId) {
                this.updateBook(parseInt(editId), new FormData(e.target));
                this.closeModal('addBookModal');
            } else {
                this.addBook(new FormData(e.target));
            }
        });

        document.getElementById('addMemberForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const editId = e.target.dataset.editId;

            if (editId) {
                this.updateMember(parseInt(editId), new FormData(e.target));
                this.closeModal('addMemberModal');
            } else {
                this.addMember(new FormData(e.target));
            }
        });
    }

    // Initialize the application
    start() {
        this.handleFormSubmission();
        this.showToast('Welcome to Kavya Libs Library Management System!', 'info');
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new LibraryManagementSystem();
    window.app.start();
});

// Add some utility styles for no-data states
const style = document.createElement('style');
style.textContent = `
    .no-data {
        text-align: center;
        color: var(--gray-500);
        font-style: italic;
        padding: var(--spacing-8) var(--spacing-4);
    }

    .form-control:invalid {
        border-color: var(--error-red);
    }

    .form-control:valid {
        border-color: var(--success-green);
    }

    .status-badge {
        white-space: nowrap;
    }

    @media (max-width: 768px) {
        .form-row {
            grid-template-columns: 1fr;
        }

        .dashboard-stats {
            grid-template-columns: repeat(2, 1fr);
        }

        .page-actions {
            flex-direction: column;
            width: 100%;
        }

        .btn {
            justify-content: center;
        }
    }
`;
document.head.appendChild(style);