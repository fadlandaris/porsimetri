import { View, Text, TouchableOpacity, Alert, ScrollView, Linking } from 'react-native';
import React, { useEffect, useState, useCallback } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { accountStyles } from '@/assets/styles/account.styles';
import { homeStyles } from '@/assets/styles/home.styles';
import { useAuth, useUser } from '@clerk/clerk-expo';
import { router } from 'expo-router';
import { accountData } from '@/data';
import { COLORS } from '@/constants/colors';
import { ImageBackground } from 'expo-image';

type AccountItem = {
  title: string;
  desc: string;
  icon: string;
  link?: string;
};

const AccountScreen: React.FC = () => {
  const { signOut } = useAuth();
  const { user } = useUser();
  const [allAccountData, setAllAccountData] = useState<AccountItem[]>([]);
  const [openMenu, setOpenMenu] = useState(false);

  useEffect(() => {
    setAllAccountData(accountData as AccountItem[]);
  }, []);

  const handleSignOut = useCallback(() => {
    Alert.alert('logout', 'Are you sure want to log out?', [
      { text: 'cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: async () => await signOut() },
    ]);
  }, [signOut]);

  const handlePress = useCallback(async (item: AccountItem) => {
    if (item.title === 'author') {
      router.push('/author/author');
      return;
    }

    if (item.link && item.link.trim().length > 0) {
      try {
        await Linking.openURL(item.link);
      } catch {
        Alert.alert('Gagal membuka tautan', 'Periksa koneksi atau format link.');
      }
      return;
    }

    // Link kosong → tetap boleh ditekan, tapi beri informasi
    Alert.alert('Info', `Belum ada link untuk menu "${item.title}".`);
  }, []);

  return (
    <View style={accountStyles.accountMainContainer}>
      <ScrollView showsVerticalScrollIndicator={false} style={accountStyles.scrollView}>

        {/* header */}
        <View style={accountStyles.headerContainer}>
          <View>
            <View style={homeStyles.locationContainer}>
              <Text style={accountStyles.locationText}>👋 Welcome</Text>
            </View>
            <Text style={homeStyles.welcomeText}>{user?.username || 'User'}!</Text>
          </View>

          <TouchableOpacity onPress={() => setOpenMenu(prev => !prev)} style={accountStyles.profileContainer}>
            <ImageBackground
              style={accountStyles.profilePicture}
              contentFit='contain'
              source={require('@/assets/images/user.gif')}
            />
          </TouchableOpacity>

          {openMenu ? (
            <TouchableOpacity onPress={handleSignOut} style={accountStyles.logoutContainer}>
              <Text style={accountStyles.logoutText}>logout?</Text>
            </TouchableOpacity>
          ) : null}
        </View>

        {/* account option container */}
        <View>
          <Text style={accountStyles.accountText}>Account Center</Text>
          <View style={{ marginTop: 16 }}>
            {allAccountData.map((item, i) => {
              const isLast = i === allAccountData.length - 1;

              return (
                <TouchableOpacity
                  key={item.title}
                  onPress={() => handlePress(item)} // semua tombol aktif
                  style={[
                    accountStyles.accountOptionContainer,
                    isLast && accountStyles.accountOptionLastContainer,
                  ]}
                >
                  <View style={accountStyles.accountContainer}>
                    <View style={accountStyles.iconContainer}>
                      <Ionicons style={{ fontSize: 14, color: COLORS.white }} name={item.icon as any} />
                    </View>
                    <View>
                      <Text style={accountStyles.accountTitle}>{item.title}</Text>
                      <Text style={accountStyles.accountDesc}>{item.desc}</Text>
                    </View>
                  </View>
                  <Ionicons style={{ color: COLORS.text, fontSize: 16 }} name='chevron-forward-outline' />
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default AccountScreen;
