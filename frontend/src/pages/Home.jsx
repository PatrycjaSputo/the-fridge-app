export default function Home() {
  return (
    <div>
      <h3>Overview</h3>
      <p>
        TheFridge is your food manager. It helps you in kitchen and in shop. 
        You don't have to remember what you need to buy...
      </p>

      <h3>Page navigation</h3>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        <li style={{ marginBottom: '10px' }}>
          <strong>Home</strong> - home page.
        </li>
        <li style={{ marginBottom: '10px' }}>
          <strong>Manage food</strong> - update your food status here.
        </li>
        <li style={{ marginBottom: '10px' }}>
          <strong>Shopping lists</strong> - Create shopping lists and read them while shopping.
        </li>
        <li style={{ marginBottom: '10px' }}>
          <strong>History</strong> - History of your food. Stats what is eaten the most in your home.
        </li>
      </ul>
      
      <p style={{ marginTop: '50px', fontSize: '12px', textAlign: 'center' }}>copyright Patrycja Sputo</p>
    </div>
  );
}