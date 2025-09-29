import Logo from '@/components/template/Logo'
import Alert from '@/components/ui/Alert'
import SignInForm from './components/SignInForm'
import useTimeOutMessage from '@/utils/hooks/useTimeOutMessage'
import { useThemeStore } from '@/store/themeStore'

export const SignInBase = ({
    disableSubmit,
}) => {
    const [message, setMessage] = useTimeOutMessage()

    const mode = useThemeStore((state) => state.mode)

    return (
        <>
            <div className="mb-15 ml-25">
                <Logo
                    imgClass="max-h-10"
                    mode={mode || defaultMode} 
                />
            </div>

            <div className="mb-5">
                <h2 className="mb-2">Sign In</h2>
            </div>
            {message && (
                <Alert showIcon className="mb-4" type="danger">
                    <span className="break-all">{message}</span>
                </Alert>
            )}
            <SignInForm
                disableSubmit={disableSubmit}
                setMessage={setMessage}
            />
        </>
    )
}

const SignIn = () => {
    return <SignInBase />
}

export default SignIn
