import { Platform } from 'react-native';
import { WebActionButton } from './WebActionButton';
import { MobileActionButton } from './MobileActionButton';

interface ActionButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary';
}

export const ActionButton: React.FC<ActionButtonProps> = (props) => {
    return Platform.OS === 'web' ? <WebActionButton {...props} /> : <MobileActionButton {...props} />;
};