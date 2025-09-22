import { Link } from 'react-router-dom';
import './style.css';
import logo from '../../assets/logo.png'

function Home() {
    return (
        <div className='home'>
            <selection className='hero'>
                <div className='hero_text'>
                    <h1>União DPA</h1>
                    <p>Comunique-se com seus clientes de forma rápida e prática</p>
                    <div className='hero__cta'>
                    <Link to="/servicos" className='btn primary'>Nossos Serviços</Link>
                    <Link to="/fale-conosco" className='btn'>Fale Conosco</Link>
                    </div>
                </div>
                <div className='hero__image'>
                    <img src={logo} alt='Equipe de contabilidade' />
                </div>
            </selection>

            <selection className='features'>
                <h2>Por que nos escolher?</h2>
                <div className='grid cls-3'>
                    <div className='card'>
                        <h3>Atendimento Rápido</h3>
                        <p>Nosso time está sempre pronto para ajudar você</p>
                </div>
                <div className='card'>
                    <h3>Tecnologia</h3>
                    <p>Suporte com qualquer aplicativo</p>
                </div>

                <div className='card'>
                    <h3>Aplicativo Móvel</h3>
                    <p>Disponivel para qualquer dispotisitvo móvel com acesso a internet</p>
                </div>  
                </div>             
                </selection>
            </div>
    );
}

export default Home;