import { StyleSheet, Platform } from 'react-native';

export const profileStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingTop: Platform.OS === 'ios' ? 20 : 15,
    marginBottom: 10,
  },
  dismissCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f2f2f7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dismissArrow: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1c1c1e',
  },
  welcomeGreeting: {
    fontSize: 32,
    fontWeight: '900',
    color: '#1c1c1e',
    marginBottom: 24,
    letterSpacing: -0.5,
  },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f2f2f7',
    marginBottom: 16,
  },
  cardLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#f6f6db',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#767854',
  },
  userInfoTextGroup: {
    justifyContent: 'center',
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1c1c1e',
    marginBottom: 2,
  },
  orderCountSub: {
    fontSize: 14,
    color: '#8e8e93',
  },
  chevronRight: {
    fontSize: 26,
    color: '#1c1c1e',
    fontWeight: '300',
  },
  menuList: {
    marginBottom: 24,
  },
  menuItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 54,
    borderBottomWidth: 1,
    borderBottomColor: '#f2f2f7',
  },
  menuItemText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1c1c1e',
  },
  menuRightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chevronRightItem: {
    fontSize: 22,
    color: '#8e8e93',
    fontWeight: '300',
  },
  logoutButton: {
  marginTop: 32,
  marginHorizontal: 20,
  marginBottom: 40,
  paddingVertical: 16,
  borderRadius: 14,
  backgroundColor: '#F44336',
  alignItems: 'center',
},

logoutText: {
  color: '#FFFFFF',
  fontSize: 16,
  fontWeight: '700',
},
});