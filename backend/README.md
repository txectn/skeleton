# Backend API Documentation

The backend is organized into **18 Django applications**, each responsible for a specific area of the system and its own API endpoints. Here each app's documentation is provided.

## 1. Accounts

- **Name:** `accounts`

### 1.1. Authentication

- **Endpoint:** `/api/auth/`
- **Providers:** Google, Facebook, Clerk (Email OTP).
- **HTTP Method:** `POST`

#### Request Data Format

**Headers:**

```http
Authorization: Bearer <provider_token>
Content-Type: application/json
```

**Bearer provider_token:** Google authorization code, Facebook authorization code, Clerk session token.

**Request Body:**

```json
{
    "provider": "google or facebook or clerk",
    "device": {
        "device": "<device_platform>",
        "browser": "<browser_user_agent>",
        "operating_system": "<operating_system>"
    }
}
```

#### Request Fields

| Field | Type | Description |
|---|---|---|
| `provider` | String | Authentication provider: `google`, `facebook`, `clerk`. |
| `device` | Object | Contains device information. |
| `device.device` | String | Device type or platform. |
| `device.browser` | String | Browser user-agent string. |
| `device.operating_system` | String | Operating system information. |

#### Response

On successful authentication, the backend returns authentication tokens:

```json
{
    "tokens": {
        "access": "<access_token>",
        "refresh": "<refresh_token>"
    }
}
```
