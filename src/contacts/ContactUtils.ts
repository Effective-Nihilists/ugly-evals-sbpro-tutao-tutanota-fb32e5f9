import {ContactSocialId} from "../api/entities/tutanota/TypeRefs.js"
import {ContactSocialType} from "../api/common/TutanotaConstants"

/**
 * Normalizes a social media ID into a full URL.
 * If the socialId already contains a full URL (starts with http or www), it returns it as-is.
 * Otherwise, it constructs the appropriate URL based on the social media type.
 *
 * @param element The contact social ID to normalize
 * @returns The full URL for the social media profile
 */
export function getSocialUrl(element: ContactSocialId): string {
	let socialUrlType = ""
	let http = "https://"
	let worldwidew = "www."

	switch (element.type) {
		case ContactSocialType.TWITTER:
			socialUrlType = "twitter.com/"

			if (element.socialId.indexOf("http") !== -1 || element.socialId.indexOf(worldwidew) !== -1) {
				socialUrlType = ""
			}

			break

		case ContactSocialType.FACEBOOK:
			socialUrlType = "facebook.com/"

			if (element.socialId.indexOf("http") !== -1 || element.socialId.indexOf(worldwidew) !== -1) {
				socialUrlType = ""
			}

			break

		case ContactSocialType.XING:
			socialUrlType = "xing.com/profile/"

			if (element.socialId.indexOf("http") !== -1 || element.socialId.indexOf(worldwidew) !== -1) {
				socialUrlType = ""
			}

			break

		case ContactSocialType.LINKED_IN:
			socialUrlType = "linkedin.com/in/"

			if (element.socialId.indexOf("http") !== -1 || element.socialId.indexOf(worldwidew) !== -1) {
				socialUrlType = ""
			}
	}

	if (element.socialId.indexOf("http") !== -1) {
		http = ""
	}

	if (element.socialId.indexOf(worldwidew) !== -1) {
		worldwidew = ""
	}

	return `${http}${worldwidew}${socialUrlType}${element.socialId.trim()}`
}
