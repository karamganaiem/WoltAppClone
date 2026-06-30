import { StyleSheet } from 'react-native';

export const registerStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#eaeaea',
  },
  logo: {
    fontSize: 26,
    fontWeight: '900',
    color: '#009de0',
    textAlign: 'center',
    letterSpacing: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 2,
  },
  errorContainer: {
    backgroundColor: '#ffebe9',
    borderColor: '#ffc8c2',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  errorText: {
    color: '#d12420',
    fontSize: 13,
    marginBottom: 2,
  },
  input: {
    height: 46,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
    fontSize: 15,
    color: '#333',
    backgroundColor: '#fafafa',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  imagePickerButton: {
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#009de0',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
    backgroundColor: '#f4fcff',
  },
  imagePickerButtonText: {
    color: '#009de0',
    fontSize: 14,
    fontWeight: '600',
  },
  imagePreview: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignSelf: 'center',
    marginVertical: 8,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginTop: 10,
    marginBottom: 8,
  },
  radioGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
  },
  outerRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  outerRadioSelected: {
    borderColor: '#009de0',
  },
  innerRadio: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#009de0',
  },
  radioLabel: {
    fontSize: 14,
    color: '#444',
  },
  submitButton: {
    backgroundColor: '#009de0',
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  loginRedirect: {
    marginTop: 16,
    alignItems: 'center',
  },
  loginRedirectText: {
    color: '#666666',
    fontSize: 14,
  }
});