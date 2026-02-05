import { engine } from 'express-handlebars';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const configureHandlebars = (app) => {
  app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: join(__dirname, '../views/layouts'),
    partialsDir: join(__dirname, '../views/partials'),
    helpers: {
      formatDate: (date, format) => {
        if (!date) return '';
        const d = new Date(date);
        if (format === 'YYYY-MM-DD') {
          return d.toISOString().split('T')[0];
        }
        return d.toLocaleDateString('vi-VN');
      },
      formatCurrency: (amount) => {
        if (!amount) return '0';
        return new Intl.NumberFormat('vi-VN', {
          style: 'currency',
          currency: 'VND'
        }).format(amount);
      },
      eq: (a, b) => a === b,
      neq: (a, b) => a !== b
    }
  }));

  app.set('view engine', 'hbs');
  app.set('views', join(__dirname, '../views'));
};
