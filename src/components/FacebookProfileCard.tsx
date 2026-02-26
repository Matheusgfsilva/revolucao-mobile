import { FacebookProfile } from '../hooks/useFacebookProfile';

interface Props {
    profile: FacebookProfile;
    isMobile?: boolean;
}

export function FacebookProfileCard({ profile, isMobile = false }: Props) {
    if (!profile) return null;

    return (
        <div
            style={{
                backgroundColor: '#ffffff',
                border: '1px solid #d8dfea',
                borderRadius: '4px',
                width: isMobile ? '100%' : '320px',
                fontFamily: '"lucida grande", tahoma, verdana, arial, sans-serif',
                color: '#333333',
                fontSize: '13px',
                boxShadow: isMobile ? 'none' : '0 1px 3px rgba(0,0,0,0.1)',
                marginTop: isMobile ? '1rem' : '0',
            }}
        >
            <div
                style={{
                    backgroundColor: '#3b5998',
                    color: '#ffffff',
                    padding: '10px 12px',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    borderTopLeftRadius: '3px',
                    borderTopRightRadius: '3px',
                }}
            >
                {profile.name}
            </div>
            <div style={{ padding: '14px' }}>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
                    <div
                        style={{
                            width: '65px',
                            height: '65px',
                            border: '1px solid #cccccc',
                            padding: '3px',
                            flexShrink: 0,
                        }}
                    >
                        {profile.photoDataUrl ? (
                            <img
                                src={profile.photoDataUrl}
                                alt="Profile"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        ) : (
                            <div style={{ width: '100%', height: '100%', backgroundColor: '#f0f0f0' }} />
                        )}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', justifyContent: 'center' }}>
                        <div><strong>Idade:</strong> {profile.age} anos</div>
                        <div><strong>Curso:</strong> {profile.course}</div>
                    </div>
                </div>
                <div style={{ borderTop: '1px solid #e9e9e9', paddingTop: '10px' }}>
                    <strong>Sobre mim:</strong>
                    <div
                        style={{
                            marginTop: '6px',
                            color: '#666666',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            lineHeight: '1.4'
                        }}
                    >
                        {profile.bio}
                    </div>
                </div>
            </div>
        </div>
    );
}
