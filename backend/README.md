<!-- 
# Backend Overview

The backend is organized into **18 Django applications**, each responsible for a specific area of the system.

## 1. Accounts

- **Name:** `accounts`
- **Endpoint:** `/api/auth/`
- **Provider:** Google
- **HTTP Method:** `POST`
- **Authentication:** Google authorization code sent as a Bearer token.

### Request Data Format

**Headers:**

```http
Authorization: Bearer <google_authorization_code>
Content-Type: application/json
```

**Request Body:**

```json
{
    "provider": "google",
    "device": {
        "device": "Desktop",
        "browser": "<browser_user_agent>",
        "operating_system": "<operating_system>"
    }
}
```

### Request Fields

| Field | Type | Description |
|---|---|---|
| `provider` | String | Authentication provider (`google, facebook, clerk`). |
| `device` | Object | Contains device information. |
| `device.device` | String | Device type or name. |
| `device.browser` | String | Browser user-agent string. |
| `device.operating_system` | String | Operating system information. |

### Response

On successful authentication, the backend returns authentication tokens:

```json
{
    "tokens": {
        "access": "<access_token>",
        "refresh": "<refresh_token>"
    }
}
``` -->




# Backend Overview

The backend is organized into **18 Django applications**, each responsible for a specific area of the system.

## 1. Accounts

- **Name:** `accounts`
- **Endpoint:** `/api/auth/`
- **Providers:** Google, Facebook, Clerk (Email OTP).
- **HTTP Method:** `POST`

### Request Data Format

**Headers:**

```http
Authorization: Bearer <provider_token>
Content-Type: application/json
```

- **Authentication:** Bearer token (Google authorization code, Facebook authorization code, Clerk session token).

**Request Body:**

```json
{
    "provider": "google, facebook, clerk",
    "device": {
        "device": "<device_platform>",
        "browser": "<browser_user_agent>",
        "operating_system": "<operating_system>"
    }
}
```

### Request Fields

| Field | Type | Description |
|---|---|---|
| `provider` | String | Authentication provider: `google`, `facebook`, `clerk`. |
| `device` | Object | Contains device information. |
| `device.device` | String | Device type or platform. |
| `device.browser` | String | Browser user-agent string. |
| `device.operating_system` | String | Operating system information. |

### Response

On successful authentication, the backend returns authentication tokens:

```json
{
    "tokens": {
        "access": "<access_token>",
        "refresh": "<refresh_token>"
    }
}
```
