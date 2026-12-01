package com.gmjgloben.baqi;

import android.content.SharedPreferences;
import android.os.Build;

import androidx.annotation.NonNull;
import androidx.security.crypto.EncryptedSharedPreferences;
import androidx.security.crypto.MasterKeys;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public final class CentralSecureStorageModule extends ReactContextBaseJavaModule {
  private static final String PREFERENCES = "baqi_central_secure_session";
  private static final String SESSION = "session";

  CentralSecureStorageModule(ReactApplicationContext context) {
    super(context);
  }

  @NonNull
  @Override
  public String getName() {
    return "CentralSecureStorage";
  }

  private SharedPreferences preferences() throws Exception {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) {
      throw new UnsupportedOperationException("Encrypted storage requires Android 6 or newer");
    }
    String masterKeyAlias = MasterKeys.getOrCreate(MasterKeys.AES256_GCM_SPEC);
    return EncryptedSharedPreferences.create(
        PREFERENCES,
        masterKeyAlias,
        getReactApplicationContext(),
        EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
        EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM
    );
  }

  @ReactMethod
  public void setSession(String value, Promise promise) {
    try {
      if (!preferences().edit().putString(SESSION, value).commit()) {
        throw new IllegalStateException("Secure session commit failed");
      }
      promise.resolve(null);
    } catch (Throwable error) {
      promise.reject("SECURE_STORAGE_WRITE_FAILED", error);
    }
  }

  @ReactMethod
  public void getSession(Promise promise) {
    try {
      promise.resolve(preferences().getString(SESSION, null));
    } catch (Throwable error) {
      // A vendor Keystore failure or invalidated key must never terminate the
      // app. Remove the unreadable encrypted preferences and require login.
      getReactApplicationContext().deleteSharedPreferences(PREFERENCES);
      promise.resolve(null);
    }
  }

  @ReactMethod
  public void clearSession(Promise promise) {
    try {
      preferences().edit().remove(SESSION).commit();
    } catch (Throwable error) {
      getReactApplicationContext().deleteSharedPreferences(PREFERENCES);
    }
    promise.resolve(null);
  }
}
