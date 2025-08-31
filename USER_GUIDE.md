# Kavya Libs User Guide

## Getting Started

Welcome to Kavya Libs, your complete library management solution! This guide will help you get the most out of your library management system.

## Navigation

### Main Menu
- **Dashboard** - Overview and statistics
- **Books** - Manage your book collection
- **Members** - Manage library members
- **Transactions** - Issue and return books
- **Reports** - Analytics and reports
- **Settings** - System configuration

### Quick Actions
- Use the search bar in the header for quick searches
- Dashboard provides quick action buttons
- Use keyboard shortcuts for faster navigation

## Managing Books

### Adding New Books
1. Go to **Books** section
2. Click **"Add New Book"**
3. Fill in required fields:
   - ISBN (must be unique)
   - Title
   - Author
   - Category
   - Total Copies
4. Optional fields:
   - Publisher
   - Publication Year
   - Description
   - Shelf Location
5. Click **"Add Book"**

### Editing Books
1. Find the book in the Books table
2. Click the **edit icon** (pencil)
3. Modify information
4. Click **"Update Book"**

### Deleting Books
1. Find the book in the Books table
2. Click the **delete icon** (trash)
3. Confirm deletion
4. **Note**: Cannot delete books with active loans

### Searching Books
- Use the search bar to find books by:
  - Title
  - Author
  - ISBN
  - Category
- Use filters to narrow results:
  - Category filter
  - Availability status

## Managing Members

### Registering New Members
1. Go to **Members** section
2. Click **"Add New Member"**
3. Fill in required fields:
   - Member ID (auto-generated)
   - First Name
   - Last Name
   - Email
   - Membership Type
4. Optional fields:
   - Phone
   - Date of Birth
   - Address
5. Click **"Add Member"**

### Member Management
- **Edit Members**: Click edit icon to modify information
- **View Details**: Click view icon for complete member profile
- **Delete Members**: Remove inactive members (no active loans)

### Membership Types
- **Regular** - Standard membership
- **Student** - Student discounts and extended periods
- **Senior** - Senior citizen benefits
- **Faculty** - Educational institution staff
- **Staff** - Library staff members

## Issue and Return Process

### Issuing Books
1. Go to **Transactions** section
2. Click **"Issue Book"**
3. Select member from dropdown
4. Select available book from dropdown
5. System automatically sets:
   - Issue date (today)
   - Due date (14 days default)
6. Add optional notes
7. Click **"Issue Book"**

### Returning Books
1. Go to **Transactions** section
2. Click **"Return Book"**
3. Select the transaction from dropdown
4. System shows:
   - Member and book details
   - Issue and due dates
   - Calculated fine (if overdue)
5. Adjust return date if needed
6. Click **"Return Book"**

### Quick Return
- From transactions table, click **return icon** for instant return
- Confirms return with today's date
- Automatically calculates fines

## Fine Management

### Automatic Calculation
- System calculates fines automatically
- Based on days overdue × daily fine rate
- Maximum fine limit prevents excessive charges

### Fine Settings (Admin)
- **Fine Per Day**: Default $1.00
- **Maximum Fine**: Default $50.00
- **Configurable**: Change in Settings

### Payment Tracking
- Fines are tracked per member
- Cumulative fine amounts shown
- Payment processing not included (manual tracking)

## Reports and Analytics

### Dashboard Analytics
- **Real-time Statistics**: Books, members, transactions
- **Popular Books Chart**: Most borrowed titles
- **Monthly Trends**: Issue/return patterns
- **Recent Activities**: Latest transactions

### Detailed Reports
- **Popular Books**: Detailed borrowing statistics
- **Member Activity**: Membership type analysis
- **Overdue Books**: Current overdue items with fines
- **Monthly Statistics**: Historical data trends

### Export Options
- **CSV Export**: For spreadsheet analysis
- **JSON Backup**: Complete data backup
- **Print Reports**: Browser printing support

## System Settings

### Library Information
- Update library name, address, contact details
- Customize library branding
- Set establishment year

### Loan Configuration
- **Loan Period**: Default 14 days
- **Renewal Period**: Default 7 days
- **Books Per Member**: Default 5 books maximum

### Fine Configuration
- Set daily fine rate
- Configure maximum fine amount
- Apply to all overdue calculations

## Data Management

### Backup Strategy
1. **Regular Backups**
   - Go to Settings > Data Management
   - Click "Backup Data"
   - Save JSON file securely

2. **Backup Schedule**
   - Weekly for active libraries
   - Monthly for smaller collections
   - Before major changes

### Data Recovery
1. **Restore from Backup**
   - Go to Settings > Data Management
   - Click "Restore Data"
   - Select your backup JSON file
   - Confirm restoration

2. **Fresh Start**
   - Click "Clear All Data"
   - Confirms with double-check
   - Removes all books, members, transactions

## Best Practices

### Data Entry
- **Consistent Format**: Use standard formats for ISBN, dates
- **Complete Information**: Fill all relevant fields
- **Regular Updates**: Keep member information current
- **Validation**: System validates required fields

### Daily Operations
1. **Morning Routine**
   - Check dashboard for overdue books
   - Review new member registrations
   - Process pending returns

2. **Throughout the Day**
   - Issue books as needed
   - Process returns immediately
   - Update member information

3. **End of Day**
   - Review daily statistics
   - Check for system messages
   - Plan next day activities

### Member Service
- **Quick Search**: Use global search for fast lookups
- **Member History**: Review borrowing patterns
- **Proactive Communication**: Monitor due dates
- **Fine Management**: Handle overdue items promptly

## Advanced Features

### Search Capabilities
- **Global Search**: Header search bar
- **Filtered Search**: Each section has specific filters
- **Sort Options**: Click column headers to sort
- **Real-time Results**: Search updates as you type

### Data Analysis
- **Popular Books**: Identify trending titles
- **Member Patterns**: Understand usage patterns
- **Collection Gaps**: Identify missing categories
- **Seasonal Trends**: Monitor borrowing patterns

### Reporting Features
- **Visual Analytics**: Charts and graphs
- **Export Data**: CSV downloads
- **Print Reports**: Browser printing
- **Historical Data**: Track changes over time

## Troubleshooting

### Common Questions

**Q: Can I use this with multiple computers?**
A: No, data is stored locally. Use backup/restore to transfer data between devices.

**Q: What happens if I clear my browser data?**
A: All library data will be lost. Always maintain regular backups.

**Q: Can I import data from other systems?**
A: You can manually enter data or modify the backup JSON format to import data.

**Q: Is there a limit to how much data I can store?**
A: Browser local storage has limits (usually 5-10MB). Monitor usage for large libraries.

**Q: Can multiple people use this simultaneously?**
A: No, this is a single-user system. For multi-user, consider a backend solution.

### Error Resolution

**Problem: Charts not showing**
- Check internet connection (Chart.js requires CDN)
- Refresh the page
- Check browser console for errors

**Problem: Data not saving**
- Ensure not in private browsing mode
- Check if local storage is enabled
- Clear browser cache and retry

**Problem: Search not working**
- Check JavaScript console for errors
- Ensure data is loaded properly
- Try refreshing the page

## Tips and Tricks

### Efficiency Tips
- Use keyboard shortcuts when available
- Bookmark frequently used reports
- Set up regular backup reminders
- Use batch operations when possible

### Data Organization
- Use consistent naming conventions
- Organize books by logical categories
- Maintain accurate member information
- Regular data cleanup and validation

### System Optimization
- Regular backups prevent data loss
- Monitor browser performance
- Keep system updated
- Clean up old transaction data periodically

## Support

### Self-Help Resources
- Check this user guide first
- Review browser console for errors
- Test with different browsers
- Clear cache and retry

### Getting Additional Help
- Email: info@kavyalibs.com
- Create GitHub issues for bugs
- Community support through forums
- Documentation updates on GitHub

---

**Enjoy managing your library with Kavya Libs!**
