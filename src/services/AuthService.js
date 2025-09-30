import ApiService from './ApiService'
import endpointConfig from '@/configs/endpoint.config'

export async function apiSignIn(data) {
    const params = new URLSearchParams(data)
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.signIn,
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        method: 'post',
        data: params.toString(),
    })
}

export async function apiSignOut() {
    return [200, true]
    // return ApiService.fetchDataWithAxios({
    //     url: endpointConfig.signOut,
    //     method: 'post',
    // })
}

export async function apiSignUp(data) {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.signUp,
        method: 'post',
        data,
    })
}

export async function apiForgotPassword(data) {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.forgotPassword,
        method: 'post',
        data,
    })
}

export async function apiResetPassword(data) {
    return ApiService.fetchDataWithAxios({
        url: endpointConfig.resetPassword,
        method: 'post',
        data,
    })
}
