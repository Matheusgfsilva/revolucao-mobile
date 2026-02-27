import React, { useState, useRef } from 'react';
import { GameState } from '../../state/gameState';
import { EraHistoricalIntro } from '../../components/EraHistoricalIntro';
import { useFacebookProfile, FacebookProfile } from '../../hooks/useFacebookProfile';
import { Era5MinigameIntro } from './Era5MinigameIntro';

interface EraProps {
    state: GameState;
    onComplete: (decisoes?: Record<string, any>, upgrades?: any) => void;
    onExit: () => void;
}

export function FacebookProfileEra({ onComplete, onExit }: EraProps) {
    const [showIntro, setShowIntro] = useState(true);
    const [showMinigameIntro, setShowMinigameIntro] = useState(false);
    const { saveFacebookProfile } = useFacebookProfile();

    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [course, setCourse] = useState('');
    const [bio, setBio] = useState('');
    const [photoDataUrl, setPhotoDataUrl] = useState('');

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.type !== 'image/jpeg' && file.type !== 'image/png') {
            alert('Por favor, selecione uma imagem JPG ou PNG.');
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            setPhotoDataUrl(reader.result as string);
        };
        reader.readAsDataURL(file);
    };

    const handleSaveProfile = (e: React.FormEvent) => {
        e.preventDefault();

        // Save profile
        const profile: FacebookProfile = {
            name: name.trim() || 'Usuário Sem Nome',
            age: parseInt(age, 10) || 0,
            course: course.trim(),
            bio: bio.trim(),
            photoDataUrl,
        };
        saveFacebookProfile(profile);

        // Mark era as complete and exit
        onComplete({ facebookProfileCreated: true });
    };

    if (showIntro) {
        return (
            <EraHistoricalIntro
                title="Redes Sociais: Orkut e Facebook"
                years="2004–2012"
                description={
                    <>
                        <p>Com a popularização da internet banda larga e dos primeiros smartphones, as redes sociais começaram a transformar a forma como as pessoas se conectavam online. Criar um perfil, adicionar amigos e compartilhar momentos virou parte do dia a dia.</p>
                        <ul style={{ listStyleType: 'disc' }}>
                            <li>Perfis personalizados com foto, idade, interesses e depoimentos.</li>
                            <li>Comunidades no Orkut sobre qualquer assunto imaginável.</li>
                            <li>"Cutucar", mural e pokes no Facebook.</li>
                            <li>Álbum de fotos digitais substituindo os álbuns físicos.</li>
                            <li>A construção da identidade online começava a ganhar força.</li>
                        </ul>
                        <p>O Orkut dominou especialmente no Brasil, criando uma geração inteira conectada por comunidades e scraps. Pouco depois, o Facebook cresceu globalmente com um visual mais limpo e foco no feed de notícias, consolidando o modelo de rede social que influenciaria todas as plataformas futuras.</p>
                    </>
                }
                images={[
                    {
                        src: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Orkut_screenshot.png",
                        caption: "Perfil clássico do Orkut com comunidades e depoimentos.",
                    },
                    {
                        src: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Facebook_profile_2005.png",
                        caption: "Primeiros perfis do Facebook com mural e informações pessoais.",
                    }
                ]}
                onStart={() => {
                    setShowIntro(false);
                    setShowMinigameIntro(true);
                }}
                onExit={onExit}
            />
        );
    }

    if (showMinigameIntro) {
        return (
            <Era5MinigameIntro
                onStart={() => setShowMinigameIntro(false)}
                onBack={() => {
                    setShowMinigameIntro(false);
                    setShowIntro(true);
                }}
            />
        );
    }

    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: '#edf0f5', // Old FB background color
                fontFamily: '"lucida grande", tahoma, verdana, arial, sans-serif',
                position: 'relative',
                overflowY: 'auto',
                padding: '20px',
                alignItems: 'center',
            }}
        >
            {/* Header Fake FB */}
            <div
                style={{
                    backgroundColor: '#3b5998',
                    color: '#ffffff',
                    padding: '10px 20px',
                    width: '100%',
                    maxWidth: '600px',
                    borderRadius: '4px',
                    marginBottom: '20px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}
            >
                <div style={{ fontWeight: 'bold', fontSize: '18px' }}>EvoluçãoBook</div>
                <button
                    onClick={onExit}
                    style={{
                        backgroundColor: 'transparent',
                        border: '1px solid #ffffff',
                        color: '#ffffff',
                        padding: '4px 8px',
                        borderRadius: '3px',
                        cursor: 'pointer',
                        fontSize: '12px'
                    }}
                >
                    Sair
                </button>
            </div>

            <div
                style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #d8dfea',
                    borderRadius: '4px',
                    width: '100%',
                    maxWidth: '600px',
                    padding: '20px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                }}
            >
                <h2 style={{ color: '#3b5998', borderBottom: '1px solid #d8dfea', paddingBottom: '10px', marginTop: 0, fontSize: '16px' }}>
                    Informações Pessoais
                </h2>
                <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '15px' }}>

                    <div>
                        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px', fontSize: '12px', color: '#333' }}>Foto de Perfil (JPG/PNG)</label>
                        <input
                            type="file"
                            accept="image/jpeg, image/png"
                            ref={fileInputRef}
                            onChange={handlePhotoUpload}
                            style={{ fontSize: '12px' }}
                        />
                        {photoDataUrl && (
                            <div style={{ marginTop: '10px', width: '100px', height: '100px', border: '1px solid #ccc', padding: '2px' }}>
                                <img src={photoDataUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
                        <label style={{ fontWeight: 'bold', fontSize: '12px', color: '#333' }}>Nome:</label>
                        <input
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            style={{ border: '1px solid #bdc7d8', padding: '5px', borderRadius: '2px', fontSize: '14px', color: '#000' }}
                            required
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
                        <label style={{ fontWeight: 'bold', fontSize: '12px', color: '#333' }}>Idade:</label>
                        <input
                            type="number"
                            value={age}
                            onChange={e => setAge(e.target.value)}
                            style={{ border: '1px solid #bdc7d8', padding: '5px', borderRadius: '2px', fontSize: '14px', color: '#000' }}
                            min="1"
                            max="120"
                            required
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
                        <label style={{ fontWeight: 'bold', fontSize: '12px', color: '#333' }}>Curso / Ocupação:</label>
                        <input
                            type="text"
                            value={course}
                            onChange={e => setCourse(e.target.value)}
                            style={{ border: '1px solid #bdc7d8', padding: '5px', borderRadius: '2px', fontSize: '14px', color: '#000' }}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
                        <label style={{ fontWeight: 'bold', fontSize: '12px', color: '#333' }}>Sobre mim:</label>
                        <textarea
                            value={bio}
                            onChange={e => setBio(e.target.value)}
                            rows={3}
                            style={{ border: '1px solid #bdc7d8', padding: '5px', borderRadius: '2px', fontSize: '14px', resize: 'vertical', color: '#000' }}
                            maxLength={150}
                        />
                        <div style={{ fontSize: '10px', color: '#777', textAlign: 'right' }}>{bio.length}/150</div>
                    </div>

                    {/* Image Grid following Era 4 pattern */}
                    <div className="historical-images-grid" style={{ marginTop: '10px', marginBottom: '10px' }}>
                        <div className="historical-image-card">
                            <img
                                src="https://s2-techtudo.glbimg.com/1gXbOA38DLEeHrtfFJZGZxZme0E=/0x0:1143x880/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_08fbf48bc0524877943fe86e43087e7a/internal_photos/bs/2021/t/T/RKgMuZRE6z0nZzWNeA1w/2012-03-06-criar-orkut31.jpg"
                                alt="Exemplo Orkut"
                            />
                            <p className="image-caption">Exemplo de Perfil Orkut</p>
                        </div>
                        <div className="historical-image-card">
                            <img
                                src="https://upload.wikimedia.org/wikipedia/commons/5/5c/Facebook_profile_2005.png"
                                alt="Exemplo Facebook"
                            />
                            <p className="image-caption">Exemplo de Perfil Facebook</p>
                        </div>
                    </div>

                    <div style={{ marginTop: '20px', borderTop: '1px solid #d8dfea', paddingTop: '15px', display: 'flex', justifyContent: 'flex-end' }}>
                        <button
                            type="submit"
                            style={{
                                backgroundColor: '#3b5998',
                                color: 'white',
                                border: '1px solid #29447e',
                                padding: '5px 15px',
                                fontWeight: 'bold',
                                fontSize: '12px',
                                cursor: 'pointer',
                                borderRadius: '2px'
                            }}
                        >
                            Salvar Perfil
                        </button>
                    </div>

                </form>
            </div>

        </div>
    );
}
