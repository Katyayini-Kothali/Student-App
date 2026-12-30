import { createRoot } from 'react-dom/client'

const myelement = (
  <table>
    <tbody>
      <tr>
        <th>Name</th>
      </tr>
      <tr>
        <td>John</td>
      </tr>
      <tr>
        <td>Elsa</td>
      </tr>
    </tbody>
  </table>
);

createRoot(document.getElementById('root')).render(
  myelement
)