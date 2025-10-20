import RNPrint from 'react-native-print';

class PrintService {
  async printProducts(products) {
    try {
      const htmlContent = this.generateHTML(products);
      
      const printOptions = {
        html: htmlContent,
        jobName: 'Products List',
        printerURL: null, // Use default printer
      };

      await RNPrint.print(printOptions);
    } catch (error) {
      console.error('Print error:', error);
      throw new Error('Failed to print products');
    }
  }

  generateHTML(products) {
    const currentDate = new Date().toLocaleDateString();
    const currentTime = new Date().toLocaleTimeString();
    
    let productsHtml = '';
    let totalValue = 0;

    products.forEach((product, index) => {
      const productValue = (product.price || 0) * (product.quantity || 0);
      totalValue += productValue;
      
      productsHtml += `
        <tr style="border-bottom: 1px solid #e5e7eb;">
          <td style="padding: 8px; text-align: center;">${index + 1}</td>
          <td style="padding: 8px;">${product.name}</td>
          <td style="padding: 8px;">${product.description || 'N/A'}</td>
          <td style="padding: 8px; text-align: center;">${product.category || 'N/A'}</td>
          <td style="padding: 8px; text-align: center;">${product.quantity || 0}</td>
          <td style="padding: 8px; text-align: right;">$${(product.price || 0).toFixed(2)}</td>
          <td style="padding: 8px; text-align: right;">$${productValue.toFixed(2)}</td>
        </tr>
      `;
    });

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Products List</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 20px;
            color: #1f2937;
          }
          .header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 2px solid #6366f1;
            padding-bottom: 20px;
          }
          .header h1 {
            color: #6366f1;
            margin: 0;
            font-size: 28px;
          }
          .header p {
            margin: 5px 0;
            color: #6b7280;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
          }
          th {
            background-color: #6366f1;
            color: white;
            padding: 12px 8px;
            text-align: left;
            font-weight: bold;
          }
          .center {
            text-align: center;
          }
          .right {
            text-align: right;
          }
          .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 2px solid #e5e7eb;
          }
          .total {
            font-size: 18px;
            font-weight: bold;
            color: #6366f1;
          }
          @media print {
            body { margin: 0; }
            .header { page-break-after: avoid; }
            table { page-break-inside: avoid; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>PRODUCTS INVENTORY</h1>
          <p>Generated on: ${currentDate} at ${currentTime}</p>
          <p>Total Products: ${products.length}</p>
        </div>

        <table>
          <thead>
            <tr>
              <th class="center" style="width: 5%;">#</th>
              <th style="width: 25%;">Product Name</th>
              <th style="width: 20%;">Description</th>
              <th class="center" style="width: 15%;">Category</th>
              <th class="center" style="width: 10%;">Quantity</th>
              <th class="right" style="width: 12%;">Unit Price</th>
              <th class="right" style="width: 13%;">Total Value</th>
            </tr>
          </thead>
          <tbody>
            ${productsHtml}
          </tbody>
        </table>

        <div class="footer">
          <div style="text-align: right;">
            <span class="total">Total Inventory Value: $${totalValue.toFixed(2)}</span>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  async checkPrintCapability() {
    try {
      const printers = await RNPrint.getAvailablePrinters();
      return printers && printers.length > 0;
    } catch (error) {
      console.error('Error checking print capability:', error);
      return false;
    }
  }
}

export default new PrintService();
