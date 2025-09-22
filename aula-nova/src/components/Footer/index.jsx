import './style.css';

function Footer() {
  return (
    <footer className="footer">
      <div className='footer__wrap'>
        <div>
            <strong> WhatsApp</strong> - CNPJ: 00.000.000/0000-00
            </div>
            <div>
                Rua das Flor, 333 - Centro - Salvador - BA
            </div>
            <div className='copy'>
                © {new Date().getFullYear()} - Todos os direitos reservados.

        </div>
      </div>
    </footer>
  );
}
export default Footer;