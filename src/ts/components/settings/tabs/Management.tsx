import { getMessage } from "src/ts/helpers/i18n/getMessage";
import DataManagement from "../other/DataManagement";
import I18nOverrides from "../other/I18nOverrides";
import LanguageSwitcher from "../other/LanguageSwitcher";

export default function ManagementTab() {

	return (
		<div className="management-sections-container">
			<div className="section support-links-section">
				<p>{getMessage("settings.management.support.message")}</p>
				<ul className="support-methods-list">
					<li><a href="https://drain.baby/roam/" className="text-link">roam downloads and help</a></li>
					<li><a href="https://github.com/glumly/Roam/issues" className="text-link">report an issue</a></li>
					<li><a href="https://github.com/RoSeal-Extension/RoSeal" className="text-link">original RoSeal source and credits</a></li>
				</ul>
			</div>
			<div className="section roseal-language-section">
				<div className="container-header">
					<h2>{getMessage("settings.management.languageSwitcher.title")}</h2>
				</div>
				<LanguageSwitcher />
			</div>
			<DataManagement />
			<I18nOverrides />
		</div>
	);
}
