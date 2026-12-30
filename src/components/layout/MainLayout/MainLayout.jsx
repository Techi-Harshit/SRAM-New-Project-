import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import './MainLayout.css';

export default function MainLayout({ children }) {
  return (
    <div id="top" className="sram-layout">
      <Header />
      <main className="sram-main">{children}</main>
      <Footer />
    </div>
  );
}
