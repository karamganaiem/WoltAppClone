import { StyleSheet } from 'react-native';

export const accountStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 40, // Reduced from 50 to pull the header up closer to the status bar
    paddingBottom: 10, // Reduced from 15
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#fff',
  },
  backButton: {
    marginRight: 15,
    paddingHorizontal: 5,
  },
  backButtonText: {
    fontSize: 32,
    color: '#009de0',
    lineHeight: 32,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  scrollBody: {
    paddingHorizontal: 20,
    paddingTop: 10, // Reduced from 20 to eliminate large gaps under the header
    paddingBottom: 20,
    alignItems: 'center',
  },
  avatarWrapper: {
    alignItems: 'center',
    marginBottom: 15, // Reduced from 30 to bring the data card up significantly
    marginTop: 5, // Reduced from 10
  },
  avatarImage: {
    width: 100, // Slightly more compact to save vertical space
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f0f0f0',
  },
  avatarFallback: {
    width: 100, // Slightly more compact to save vertical space
    height: 100,
    borderRadius: 50,
    backgroundColor: '#009de0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarFallbackText: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '700',
  },
  usernameTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222',
    marginTop: 8, // Reduced from 12
    textTransform: 'capitalize',
  },
  infoGrid: {
    width: '100%',
    backgroundColor: '#fdfdfd',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 5, // Tighter container padding
    borderWidth: 1,
    borderColor: '#f0f0f0',
    marginBottom: 20, // Reduced from 30
  },
  infoBlock: {
    width: '100%',
    paddingVertical: 10, // Reduced from 12 for a cleaner, compact list look
    borderBottomWidth: 1,
    borderBottomColor: '#f7f7f7',
  },
  infoLabel: {
    fontSize: 11, // Sharper presentation
    color: '#888',
    fontWeight: '600',
    marginBottom: 2, // Reduced from 4
    textTransform: 'uppercase',
  },
  infoValue: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  signOutButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#ff3b30',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#ff3b30',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
    marginTop: 5, // Keeps it closely tucked below the grid
  },
  signOutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});