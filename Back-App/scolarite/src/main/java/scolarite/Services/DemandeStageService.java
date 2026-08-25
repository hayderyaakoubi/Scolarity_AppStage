package scolarite.Services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import scolarite.Models.DemandeStage;
import scolarite.Models.Etudiants;
import scolarite.Repositories.DemandeStageRepositorie;

@Service
@Transactional
public class DemandeStageService {
	@Autowired
	DemandeStageRepositorie demandeStagerepositorie;
	
	
	public DemandeStage Ajout(DemandeStage admin) {
		return demandeStagerepositorie.save(admin);
	}
	
	
		public List<DemandeStage> Afficher() {
			return (List<DemandeStage>) demandeStagerepositorie.findAll();
		}
		public DemandeStage VerifStageByEtudiant(Etudiants etudiant) {
			return demandeStagerepositorie.findByEtudiant(etudiant);
		}
		// Refuser demande Stage
		public void delete(int id) {
			
			demandeStagerepositorie.deleteById(id);
		}
		// Accepter Demande Stage
		public DemandeStage GetStage(int id)
		{
			return demandeStagerepositorie.findById(id).get(); 
				
		}
}
