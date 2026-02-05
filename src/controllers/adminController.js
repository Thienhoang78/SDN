import * as bookingService from '../services/bookingService.js';

export const getBookingSummary = async (req, res) => {
  try {
    // Phân quyền thủ công (nên dùng middleware sau này)
    if (req.query.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const summary = await bookingService.getBookingSummary();
    res.json(summary);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// View rendering function
export const renderDashboard = async (req, res) => {
  try {
    // Phân quyền thủ công (nên dùng middleware sau này)
    if (req.query.role !== 'admin') {
      return res.render('admin/dashboard', { 
        title: 'Dashboard Admin', 
        summary: null, 
        error: 'Access denied' 
      });
    }

    const summary = await bookingService.getBookingSummary();
    res.render('admin/dashboard', { title: 'Dashboard Admin', summary });
  } catch (err) {
    res.render('admin/dashboard', { 
      title: 'Dashboard Admin', 
      summary: null, 
      error: err.message 
    });
  }
};
