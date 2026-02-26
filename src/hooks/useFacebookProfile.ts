export interface FacebookProfile {
    name: string;
    age: number;
    course: string;
    bio: string;
    photoDataUrl: string;
}

const STORAGE_KEY = 'fbProfile';

export function useFacebookProfile() {
    const getFacebookProfile = (): FacebookProfile | null => {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Failed to parse Facebook Profile data', e);
            return null;
        }
    };

    const saveFacebookProfile = (profile: FacebookProfile) => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
        } catch (e) {
            console.error('Failed to save Facebook Profile data', e);
        }
    };

    const clearFacebookProfile = () => {
        localStorage.removeItem(STORAGE_KEY);
    };

    return { getFacebookProfile, saveFacebookProfile, clearFacebookProfile };
}
