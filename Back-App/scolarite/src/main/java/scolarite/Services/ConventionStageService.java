package scolarite.Services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import scolarite.Models.ConventionStage;
import scolarite.Models.DemandeStage;
import scolarite.Models.Etudiants;
import scolarite.Repositories.ConventionStageRepositorie;

@Service
@Transactional
public class ConventionStageService {
	@Autowired
	ConventionStageRepositorie conventionrepositorie;
	
	
	public ConventionStage Ajout(ConventionStage convention) {
		return conventionrepositorie.save(convention);
	}
	
	
		public List<ConventionStage> Afficher() {
			return (List<ConventionStage>) conventionrepositorie.findAll();
		}
		
		public ConventionStage VerifConventionByEtudiant(Etudiants etudiant) {
			return conventionrepositorie.findByEtudiant(etudiant);
		}

}
