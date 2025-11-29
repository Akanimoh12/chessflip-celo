import { useState } from 'react';
import { Button, Input, Card, CardContent, CardHeader, CardTitle } from '@/components/atoms';
import { X } from 'lucide-react';
import { Icon } from '@/components/atoms/Icon';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (username: string) => void;
  isLoading?: boolean;
}

export const RegistrationModal = ({
  isOpen,
  onClose,
  onSuccess,
  isLoading = false,
}: RegistrationModalProps) => {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [touched, setTouched] = useState(false);

  // Validation function
  const validateUsername = (value: string): string => {
    if (!value) return 'Username is required';
    if (value.length < 3) return 'Username must be at least 3 characters';
    if (value.length > 20) return 'Username must be at most 20 characters';
    if (!/^\w+$/.test(value)) {
      return 'Username can only contain letters, numbers, and underscores';
    }
    return '';
  };

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUsername(value);
    if (touched) {
      setError(validateUsername(value));
    }
  };

  const handleBlur = () => {
    setTouched(true);
    setError(validateUsername(username));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationError = validateUsername(username);
    if (validationError) {
      setError(validationError);
      setTouched(true);
      return;
    }

    // Call the success callback with the username
    onSuccess(username);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-primary/50 flex items-center justify-center z-50 p-4">
      <Card
        variant="default"
        className="w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <CardHeader className="flex items-center justify-between">
          <CardTitle>Register to Play</CardTitle>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="p-xs text-primary hover:bg-accent rounded-brutalist transition-colors disabled:opacity-50"
            aria-label="Close registration modal"
          >
            <Icon icon={X} size="md" />
          </button>
        </CardHeader>

        {/* Form Content */}
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-md">
            <p className="text-sm text-primary/70">
              Choose a unique username to get started. You'll use this to appear on the leaderboard.
            </p>

            <Input
              label="Username"
              type="text"
              placeholder="Enter username (3-20 characters)"
              value={username}
              onChange={handleUsernameChange}
              onBlur={handleBlur}
              error={touched ? error : ''}
              disabled={isLoading}
              autoFocus
              maxLength={20}
            />

            {/* Validation feedback */}
            {touched && !error && username && (
              <p className="text-sm text-primary/70">✓ Username looks good!</p>
            )}

            {/* Action Buttons */}
            <div className="flex gap-md pt-md">
              <Button
                variant="secondary"
                size="md"
                onClick={onClose}
                disabled={isLoading}
                className="flex-1"
                type="button"
              >
                Cancel
              </Button>
              <Button
                variant="brand"
                size="md"
                type="submit"
                disabled={isLoading || !!error || !username}
                isLoading={isLoading}
                className="flex-1"
              >
                Register & Play
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

RegistrationModal.displayName = 'RegistrationModal';
