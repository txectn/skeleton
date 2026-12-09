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
- **HTTP Method:** `POST`
- **Supported Providers:** Google, Facebook, Clerk (Email OTP).

### Request Data Format

The backend accepts authentication requests from three providers. All requests use the same endpoint and JSON body structure, but the authorization token differs depending on the provider.

#### 1. Google Authentication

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

#### 2. Facebook Authentication

**Headers:**

```http
Authorization: Bearer <facebook_authorization_code>
Content-Type: application/json
```

**Request Body:**

```json
{
    "provider": "facebook",
    "device": {
        "device": "Desktop",
        "browser": "<browser_user_agent>",
        "operating_system": "<operating_system>"
    }
}
```

#### 3. Clerk Authentication (Email OTP)

Clerk handles email OTP verification on the frontend. After successful verification, the frontend retrieves a Clerk session token and sends it to the backend.

**Headers:**

```http
Authorization: Bearer <clerk_session_token>
Content-Type: application/json
```

**Request Body:**

```json
{
    "provider": "clerk",
    "device": {
        "device": "<device_platform>",
        "browser": "<browser_user_agent>",
        "operating_system": "<browser_user_agent>"
    }
}
```

### Request Fields

| Field | Type | Description |
|---|---|---|
| `provider` | String | Authentication provider: `google`, `facebook`, or `clerk`. |
| `device` | Object | Contains device information. |
| `device.device` | String | Device type or platform. |
| `device.browser` | String | Browser user-agent string. |
| `device.operating_system` | String | Operating system information. |

### Response

On successful authentication, the backend returns access and refresh tokens:

```json
{
    "tokens": {
        "access": "<access_token>",
        "refresh": "<refresh_token>"
    }
}
```
